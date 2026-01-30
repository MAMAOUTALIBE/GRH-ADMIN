import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../../core/imageWithBasePath";
import Footer from "../../../../../core/common/footer/footer";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import "overlayscrollbars/overlayscrollbars.css";
import {
  listMessages,
  listThreads,
  markThreadRead,
  sendMessage,
} from "../../../../services/api/chat";

interface ChatParticipant {
  id: number;
  full_name: string;
  avatar_url?: string | null;
  is_self?: boolean;
}

interface ChatLastMessage {
  id: number;
  body?: string;
  sender_name?: string;
  created_at?: string;
}

interface ChatThread {
  id: number;
  title?: string | null;
  is_group: boolean;
  participants: ChatParticipant[];
  last_message_at?: string | null;
  last_message_preview?: ChatLastMessage | null;
  unread_count?: number;
}

interface ChatMessage {
  id: number;
  thread: number;
  sender: ChatParticipant;
  body?: string;
  attachments?: unknown[];
  created_at?: string;
  edited_at?: string | null;
}

const normalizeList = (payload: any): any[] => {
  if (!payload) {
    return [];
  }
  if (Array.isArray(payload)) {
    return payload;
  }
  if (payload.results) {
    return payload.results;
  }
  return [];
};

const formatTime = (value?: string) => {
  if (!value) {
    return "—";
  }
  try {
    return new Date(value).toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (error) {
    return "—";
  }
};

const Chat = () => {
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [threadsLoading, setThreadsLoading] = useState(false);
  const [threadsError, setThreadsError] = useState<string | null>(null);
  const [selectedThreadId, setSelectedThreadId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messagesError, setMessagesError] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const searchDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [composerValue, setComposerValue] = useState("");
  const [isSending, setIsSending] = useState(false);

  const selectedThread = useMemo(
    () => threads.find((thread) => thread.id === selectedThreadId) ?? null,
    [threads, selectedThreadId]
  );

  const fetchThreads = useCallback(
    async (options?: { suppressLoading?: boolean }) => {
      const { suppressLoading = false } = options ?? {};
      if (!suppressLoading) {
        setThreadsLoading(true);
      }
      setThreadsError(null);
      try {
        const payload = await listThreads({ search: searchQuery });
        const normalized = normalizeList(payload);
        setThreads(normalized);
        setSelectedThreadId((prev) => {
          if (prev && normalized.some((thread) => thread.id === prev)) {
            return prev;
          }
          return normalized[0]?.id ?? null;
        });
      } catch (error) {
        console.error(error);
        setThreadsError("Impossible de charger les conversations.");
      } finally {
        if (!suppressLoading) {
          setThreadsLoading(false);
        }
      }
    },
    [searchQuery]
  );

  const fetchMessages = useCallback(
    async (threadId: number) => {
      setMessagesLoading(true);
      setMessagesError(null);
      try {
        const payload = await listMessages(threadId);
        setMessages(normalizeList(payload));
        try {
          await markThreadRead(threadId);
        } catch (readError) {
          console.warn("markThreadRead", readError);
        }
        await fetchThreads({ suppressLoading: true });
      } catch (error) {
        console.error(error);
        setMessagesError("Impossible de récupérer les messages.");
      } finally {
        setMessagesLoading(false);
      }
    },
    [fetchThreads]
  );

  useEffect(() => {
    if (searchDebounce.current) {
      window.clearTimeout(searchDebounce.current);
    }
    searchDebounce.current = window.setTimeout(() => {
      setSearchQuery(searchInput);
    }, 400);
    return () => {
      if (searchDebounce.current) {
        window.clearTimeout(searchDebounce.current);
      }
    };
  }, [searchInput]);

  useEffect(() => {
    fetchThreads();
  }, [fetchThreads]);

  useEffect(() => {
    if (selectedThreadId) {
      fetchMessages(selectedThreadId);
    } else {
      setMessages([]);
    }
  }, [selectedThreadId, fetchMessages]);

  const handleThreadSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(event.target.value);
  };

  const handleSelectThread = (threadId: number) => {
    setSelectedThreadId(threadId);
  };

  const handleRetryThreads = () => fetchThreads();
  const handleRetryMessages = () => {
    if (selectedThreadId) {
      fetchMessages(selectedThreadId);
    }
  };

  const handleSendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedThreadId || !composerValue.trim()) {
      return;
    }
    setIsSending(true);
    try {
      const payload = { body: composerValue.trim() };
      const created = await sendMessage(selectedThreadId, payload);
      setMessages((prev) => [...prev, created]);
      setComposerValue("");
      fetchThreads({ suppressLoading: true });
    } catch (error) {
      console.error(error);
      setMessagesError("Impossible d'envoyer le message.");
    } finally {
      setIsSending(false);
    }
  };

  const renderAvatar = (participant?: ChatParticipant) => {
    const initials = participant?.full_name?.charAt(0) ?? "?";
    if (participant?.avatar_url) {
      return (
        <ImageWithBasePath
          src={participant.avatar_url}
          className="rounded-circle"
          alt={participant.full_name || "Utilisateur"}
          width={48}
          height={48}
        />
      );
    }
    return (
      <div className="avatar avatar-lg online me-2 bg-secondary text-white d-flex align-items-center justify-content-center">
        {initials}
      </div>
    );
  };

  const renderThreadLabel = (thread: ChatThread) => {
    if (thread.title) {
      return thread.title;
    }
    const others = thread.participants.filter((participant) => !participant.is_self);
    if (others.length > 0) {
      return others.map((participant) => participant.full_name).join(", ");
    }
    return thread.participants[0]?.full_name || "Conversation";
  };

  const getThreadSubtitle = (thread: ChatThread) => {
    if (thread.last_message_preview?.body) {
      return thread.last_message_preview.body;
    }
    return "Aucun message";
  };

  return (
    <>
      <div className="page-wrapper">
        <div className="content content-two">
          <div className="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
            <div className="flex-grow-1">
              <h5 className="fw-bold mb-0">Messagerie</h5>
            </div>
          </div>
          <div className="chat-wrapper">
            <div className="sidebar-group">
              <OverlayScrollbarsComponent
                style={{ height: "calc(100vh - 186px)" }}
                id="chats"
                className="sidebar-content active slimscroll"
              >
                <div className="slimscroll">
                  <div className="chat-search-header">
                    <div className="header-title d-flex align-items-center justify-content-between">
                      <h6 className="mb-3">Conversations</h6>
                    </div>
                    <div className="search-wrap">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Rechercher"
                          value={searchInput}
                          onChange={handleThreadSearch}
                        />
                        <span className="input-group-text">
                          <i className="isax isax-search-normal-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="sidebar-body chat-body" id="chatsidebar">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="chat-title mb-0">Toutes les discussions</h6>
                    </div>
                    {threadsLoading ? (
                      Array.from({ length: 4 }).map((_, index) => (
                        <div className="chat-list" key={`skeleton-${index}`}>
                          <div className="avatar avatar-lg online me-2 placeholder" />
                          <div className="chat-user-info">
                            <div className="chat-user-msg">
                              <div className="placeholder-line short" />
                              <div className="placeholder-line" />
                            </div>
                          </div>
                        </div>
                      ))
                    ) : threadsError ? (
                      <div className="alert alert-warning py-2">
                        <small>{threadsError}</small>
                        <button
                          className="btn btn-sm btn-link"
                          onClick={handleRetryThreads}
                        >
                          Réessayer
                        </button>
                      </div>
                    ) : threads.length === 0 ? (
                      <div className="text-muted pb-2">Aucune conversation</div>
                    ) : (
                      threads.map((thread) => {
                        const primary = thread.participants.find((participant) => !participant.is_self) ?? thread.participants[0];
                        return (
                          <div
                            key={thread.id}
                            className={`chat-list ${thread.id === selectedThreadId ? "active" : ""}`}
                            onClick={() => handleSelectThread(thread.id)}
                          >
                            <div className="avatar avatar-lg online me-2">
                              {renderAvatar(primary)}
                            </div>
                            <div className="chat-user-info">
                              <div className="chat-user-msg">
                                <h6>{renderThreadLabel(thread)}</h6>
                                <p className="text-muted">
                                  {getThreadSubtitle(thread)}
                                </p>
                              </div>
                              <div className="chat-user-time">
                                <span className="time">
                                  {formatTime(thread.last_message_at ?? thread.last_message_preview?.created_at)}
                                </span>
                                {thread.unread_count ? (
                                  <div className="chat-pin">
                                    <span className="count-message fs-12 fw-semibold">
                                      {thread.unread_count}
                                    </span>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </OverlayScrollbarsComponent>
            </div>
            <div className="chat chat-messages show" id="middle">
              <div>
                <div className="chat-header">
                  {selectedThread ? (
                    <div className="user-details">
                      <div className="d-xl-none">
                        <Link className="text-muted chat-close me-2" to="#">
                          <i className="fas fa-arrow-left" />
                        </Link>
                      </div>
                      <div className="avatar avatar-lg online flex-shrink-0">
                        {renderAvatar(
                          selectedThread.participants.find((participant) => !participant.is_self) ?? selectedThread.participants[0]
                        )}
                      </div>
                      <div className="ms-2 overflow-hidden">
                        <h6 className="mb-0">{renderThreadLabel(selectedThread)}</h6>
                        <span className="last-seen text-muted">
                          {selectedThread.last_message_at
                            ? `Dernier message ${new Date(
                              selectedThread.last_message_at
                            ).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" })}`
                            : "Aucun message"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="user-details">
                      <div className="ms-2 overflow-hidden">
                        <h6 className="mb-0">Sélectionnez une conversation</h6>
                      </div>
                    </div>
                  )}
                  <div className="chat-options">
                    <ul className="list-unstyled">
                      <li>
                        <Link
                          to="#"
                          className="btn chat-search-btn"
                          data-bs-toggle="tooltip"
                          data-bs-placement="bottom"
                          title="Rechercher"
                        >
                          <i className="isax isax-search-normal-1" />
                        </Link>
                      </li>
                      <li>
                        <Link className="btn no-bg" to="#" data-bs-toggle="dropdown">
                          <i className="ti ti-dots-vertical" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link to="#" className="dropdown-item">
                              <i className="ti ti-volume-off me-2" />
                              Mute Notification
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                  <div className="chat-search search-wrap contact-search">
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Rechercher dans la conversation"
                        disabled
                        value=""
                      />
                      <span className="input-group-text">
                        <i className="isax isax-search-normal-1" />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="chat-body chat-page-group slimscroll">
                  <div className="messages">
                    {messagesLoading ? (
                      Array.from({ length: 3 }).map((_, index) => (
                        <div className="chats" key={`msg-skeleton-${index}`}>
                          <div className="chat-avatar placeholder" />
                          <div className="chat-content">
                            <div className="chat-profile-name">
                              <div className="placeholder-line short" />
                            </div>
                            <div className="chat-info">
                              <div className="message-content">
                                <div className="placeholder-line" />
                                <div className="placeholder-line" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : messagesError ? (
                      <div className="alert alert-warning d-flex align-items-center justify-content-between">
                        <span>{messagesError}</span>
                        <button className="btn btn-sm btn-link" onClick={handleRetryMessages}>
                          Réessayer
                        </button>
                      </div>
                    ) : !selectedThread ? (
                      <div className="text-center text-muted py-5">
                        Sélectionnez une discussion pour voir les messages.
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="text-center text-muted py-5">Aucun message</div>
                    ) : (
                      messages.map((message) => {
                        const isCurrentUser = message.sender.is_self;
                        return isCurrentUser ? (
                          <div className="chats chats-right" key={message.id}>
                            <div className="chat-content">
                              <div className="chat-info">
                                <div className="message-content">
                                  {message.body || "—"}
                                </div>
                              </div>
                              <div className="chat-profile-name text-end">
                                <h6>
                                  Vous
                                  <i className="ti ti-circle-filled fs-7 mx-2" />
                                  <span className="chat-time">
                                    {formatTime(message.created_at)}
                                  </span>
                                </h6>
                              </div>
                            </div>
                            <div className="chat-avatar">
                              {renderAvatar(message.sender)}
                            </div>
                          </div>
                        ) : (
                          <div className="chats" key={message.id}>
                            <div className="chat-avatar">
                              {renderAvatar(message.sender)}
                            </div>
                            <div className="chat-content">
                              <div className="chat-profile-name">
                                <h6>
                                  {message.sender.full_name || "Utilisateur"}
                                  <i className="ti ti-circle-filled fs-7 mx-2" />
                                  <span className="chat-time">
                                    {formatTime(message.created_at)}
                                  </span>
                                </h6>
                              </div>
                              <div className="chat-info">
                                <div className="message-content">
                                  {message.body || "—"}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
              <div className="chat-footer">
                <form className="footer-form" onSubmit={handleSendMessage}>
                  <div className="chat-footer-wrap">
                    <div className="form-item">
                      <Link to="#" className="action-circle">
                        <i className="ti ti-microphone" />
                      </Link>
                    </div>
                    <div className="form-wrap">
                      <input
                        type="text"
                        className="form-control"
                        placeholder={
                          selectedThread
                            ? "Tapez votre message"
                            : "Sélectionnez une discussion"
                        }
                        value={composerValue}
                        onChange={(event) => setComposerValue(event.target.value)}
                        disabled={!selectedThread}
                      />
                    </div>
                    <div className="form-item emoj-action-foot">
                      <Link to="#" className="action-circle">
                        <i className="ti ti-mood-smile" />
                      </Link>
                    </div>
                    <div className="form-item position-relative d-flex align-items-center justify-content-center ">
                      <Link to="#" className="action-circle file-action position-absolute">
                        <i className="ti ti-folder" />
                      </Link>
                      <input type="file" className="open-file position-relative" name="files" id="files" />
                    </div>
                    <div className="form-btn">
                      <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={!selectedThread || isSending || !composerValue.trim()}
                      >
                        <i className="ti ti-send" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Chat;
