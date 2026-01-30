import axios from "axios";

const CHAT_ROOT = "/api/v1/chat";

export interface ThreadListParams {
  search?: string;
  page?: number;
}

export interface SendMessagePayload {
  body: string;
  attachments?: unknown[];
}

export const listThreads = async (params?: ThreadListParams) => {
  const response = await axios.get(`${CHAT_ROOT}/threads/`, { params });
  return response.data;
};

export const getThread = async (threadId: number | string) => {
  const response = await axios.get(`${CHAT_ROOT}/threads/${threadId}/`);
  return response.data;
};

export const listMessages = async (threadId: number | string, page?: number) => {
  const response = await axios.get(`${CHAT_ROOT}/threads/${threadId}/messages/`, {
    params: page ? { page } : undefined,
  });
  return response.data;
};

export const sendMessage = async (
  threadId: number | string,
  payload: SendMessagePayload
) => {
  const response = await axios.post(
    `${CHAT_ROOT}/threads/${threadId}/messages/`,
    payload
  );
  return response.data;
};

export const markThreadRead = async (threadId: number | string) => {
  await axios.post(`${CHAT_ROOT}/threads/${threadId}/mark-read/`);
};

export const createThread = async (payload: Partial<{ title: string; is_group: boolean; participant_ids: number[] }>) => {
  const response = await axios.post(`${CHAT_ROOT}/threads/`, payload);
  return response.data;
};

export const chatApi = {
  listThreads,
  getThread,
  listMessages,
  sendMessage,
  markThreadRead,
  createThread,
};
