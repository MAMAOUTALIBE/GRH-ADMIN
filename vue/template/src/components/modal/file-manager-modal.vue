<template>
    <div class="modal fade" id="add_folder">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title mb-0">Create Folder</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="mb-0">
                            <label class="form-label">Folder Name</label>
                            <input type="text" class="form-control">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Add New Folder</button>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- end modal -->

    <div class="modal fade" id="add_member">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title">Add Members</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <div class="modal-body pb-2">
                    <div class="position-relative mb-3">
                        <input type="text" class="form-control" placeholder="Search Email">
                    </div>
                    <div class="form-check ps-0">
                        <label class="form-check-label member-check-list activate d-flex align-items-center justify-content-between p-2 rounded mb-1">
                            <span class="d-flex align-items-center text-dark">
                                <span>
                                    <img src="@/assets/img/profiles/avatar-01.jpg" class="avatar avatar-md avatar-rounded me-2" alt="Img">
                                </span> Sophie
                            </span>
                            <input type="checkbox" class="form-check-input" checked>
                        </label>
                        <label class="form-check-label member-check-list d-flex align-items-center justify-content-between p-2 rounded mb-1">
                            <span class="d-flex align-items-center text-dark">
                                <span>
                                    <img src="@/assets/img/profiles/avatar-02.jpg" class="avatar avatar-md avatar-rounded me-2" alt="Img">
                                </span> Cameron
                            </span>
                            <input type="checkbox" class="form-check-input">
                        </label>
                        <label class="form-check-label member-check-list d-flex align-items-center justify-content-between p-2 rounded mb-1">
                            <span class="d-flex align-items-center text-dark">
                                <span>
                                    <img src="@/assets/img/profiles/avatar-03.jpg" class="avatar avatar-md avatar-rounded me-2" alt="Img">
                                </span> Doris
                            </span>
                            <input type="checkbox" class="form-check-input">
                        </label>
                        <label class="form-check-label member-check-list d-flex align-items-center justify-content-between p-2 rounded mb-1">
                            <span class="d-flex align-items-center text-dark">
                                <span>
                                    <img src="@/assets/img/profiles/avatar-04.jpg" class="avatar avatar-md avatar-rounded me-2" alt="Img">
                                </span> Rufana
                            </span>
                            <input type="checkbox" class="form-check-input">
                        </label>
                        <label class="form-check-label member-check-list d-flex align-items-center justify-content-between p-2 rounded mb-1">
                            <span class="d-flex align-items-center text-dark">
                                <span>
                                    <img src="@/assets/img/profiles/avatar-04.jpg" class="avatar avatar-md avatar-rounded me-2" alt="Img">
                                </span> Michael
                            </span>
                            <input type="checkbox" class="form-check-input">
                        </label>
                    </div>
                </div>

            </div>
        </div>
    </div> <!-- end modal -->

    <div class="sidebar-themesettings offcanvas offcanvas-end" id="preview">
        <div class="offcanvas-header d-flex align-items-center justify-content-between bg-dark">
            <div>
                <h4 class="mb-1 text-white">Preview</h4>
            </div>
            <div class="d-flex align-items-center">
                <a href="#" class="d-flex align-items-center justify-content-center me-3"><i class="ti ti-star-filled filled text-warning"></i></a>
                <a href="#" class="d-flex align-items-center justify-content-center text-white me-3"><i class="ti ti-trash"></i></a>
                <a href="#" class="custom-btn-close d-flex align-items-center justify-content-center text-white" data-bs-dismiss="offcanvas"><i class="ti ti-x"></i></a>
            </div>
        </div>
        <div class="offcanvas-body p-0">
            <div class="bg-light p-3 text-center">
                <div class="mb-2">
                    <img src="@/assets/img/icons/pdf-icon.svg" alt="icon">
                </div>
                <h6 class="mb-1">Document Final Proof Read<span class="badge bg-secondary fw-normal fs-10 ms-2">2.4 GB</span></h6>
                <p class="mb-0">Last Accessed on 15 Mar 2025, 08:15:23 PM</p>
            </div>
            <div class="p-3">
                <h6 class="mb-2">File Info</h6>
                <div class="border rounded d-flex align-items-center justify-content-between p-2 pb-0 gx-2 mb-3">
                    <div class="text-center mb-2 border-end pe-2">
                        <p class="fs-12 mb-0">File Type</p>
                        <p class="text-dark mb-0">PDF</p>
                    </div>
                    <div class="text-center mb-2 border-end pe-2">
                        <p class="fs-12 mb-0">Created on</p>
                        <p class="text-dark table-nowrap mb-0">22 Feb 2025, 08:30 PM</p>
                    </div>
                    <div class="text-center mb-2 border-0">
                        <p class="fs-12 mb-0">Location</p>
                        <p class="text-dark mb-0">Drive</p>
                    </div>
                </div>
                <div class="mb-3">
                    <h6 class="mb-2">Description</h6>
                    <div class="snow-editor">
                        <div class="quill-editor">
                            <div class="editor three-line">
                                <div class="editor-container">
                                    <div ref="editorRef" class="quill-editor" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <h6 class="mb-2">Recent Activity</h6>
                <div class="card shadow-none">
                    <div class="card-body p-3 pb-0">
                        <h6 class="mb-3 fs-16">Today</h6>
                        <ul class="recent-activity mb-3">
                            <li class="d-flex pb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-01.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2 flex-grow-1">
                                    <p class="mb-0"><span class="text-dark">Mercy</span> Added New File in <span class="text-dark">Drive</span></p>
                                    <p class="mb-0">05:22 PM</p>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-video text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">All_files.mp4</p>
                                        </div>
                                        <span class="fs-12">8.2 MB</span>
                                    </div>
                                </div>
                            </li>
                            <li class="d-flex">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-15.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2 flex-grow-1">
                                    <p class="mb-0"><span class="text-dark">Druman</span> Added New File in <span class="text-dark">ROOT FOLDER</span></p>
                                    <p class="mb-0">05:23 PM</p>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-photo text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">Screen.png</p>
                                        </div>
                                        <span class="fs-12">3.2 MB</span>
                                    </div>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-file-zip text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">Finaldraft.zip</p>
                                        </div>
                                        <span class="fs-12">4 MB</span>
                                    </div>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-photo text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">Photo.jpg</p>
                                        </div>
                                        <span class="fs-12">6.5 MB</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <h6 class="mb-2 fs-16">28 Jan 2025</h6>
                        <ul class="recent-activity mb-3">
                            <li class="d-flex pb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-05.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2 flex-grow-1">
                                    <p class="mb-0"><span class="text-dark">Mercy</span> Added New File in <span class="text-dark">Personal Assets</span></p>
                                    <p class="mb-0">05:22 PM</p>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-photo text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">Photo_12.jpg</p>
                                        </div>
                                        <span class="fs-12">6.2 MB</span>
                                    </div>
                                </div>
                            </li>
                            <li class="d-flex">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-06.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2 flex-grow-1">
                                    <p class="mb-0"><span class="text-dark">Jackson</span> Added New File in <span class="text-dark">Drive</span></p>
                                    <p class="mb-0">05:23 PM</p>
                                    <div class="bg-light rounded p-2 d-flex align-items-center justify-content-between mt-1">
                                        <div class="d-flex align-items-center">
                                            <i class="ti ti-photo text-dark fs-16"></i>
                                            <p class="ms-2 mb-0">Photo.jpg</p>
                                        </div>
                                        <span class="fs-12">15.5 MB</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="d-flex align-items-center justify-content-between">
                    <h6 class="mb-2">Members</h6>
                    <a href="javascript:void(0);" class="fs-12 link-primary mb-2" data-bs-toggle="modal" data-bs-target="#add_member">Add Members</a>
                </div>
                <div class="card shadow-none mb-0">
                    <div class="card-body p-3 pb-0">
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center mb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-07.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2">
                                    <h6 class="fw-medium mb-1 fs-16">Anthony Lewis</h6>
                                    <p class="fs-12 mb-0">Finance</p>
                                </div>
                            </div>
                            <a href="javascript:void(0);" class="user-icon mb-2">
                                <i class="ti ti-user-x fs-16"></i>
                            </a>
                        </div>
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center mb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-06.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2">
                                    <h6 class="fw-medium mb-1 fs-16">Harvey Smith</h6>
                                    <p class="fs-12 mb-0">Developer</p>
                                </div>
                            </div>
                            <a href="javascript:void(0);" class="user-icon mb-2">
                                <i class="ti ti-user-x fs-16"></i>
                            </a>
                        </div>
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center mb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-02.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2">
                                    <h6 class="fw-medium mb-1 fs-16">Stephan Peralt</h6>
                                    <p class="fs-12 mb-0">Executive Officer</p>
                                </div>
                            </div>
                            <a href="javascript:void(0);" class="user-icon mb-2">
                                <i class="ti ti-user-x fs-16"></i>
                            </a>
                        </div>
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center mb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-08.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2">
                                    <h6 class="fw-medium mb-1 fs-16">Doglas Martini</h6>
                                    <p class="fs-12 mb-0">Manager</p>
                                </div>
                            </div>
                            <a href="javascript:void(0);" class="user-icon mb-2">
                                <i class="ti ti-user-x fs-16"></i>
                            </a>
                        </div>
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center mb-2">
                                <span class="avatar avatar-md">
                                    <img src="@/assets/img/profiles/avatar-01.jpg" class="rounded-circle" alt="img">
                                </span>
                                <div class="ms-2">
                                    <h6 class="fw-medium mb-1 fs-16">Linda Ray</h6>
                                    <p class="fs-12 mb-0">Finance</p>
                                </div>
                            </div>
                            <a href="javascript:void(0);" class="user-icon mb-2">
                                <i class="ti ti-user-x fs-16"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end offcanvas -->

    <div class="modal fade" id="delete-modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <span class="d-inline-flex align-items-center justify-content-center p-2 rounded-circle bg-danger mb-2"><i class="ti ti-trash fs-24 text-white"></i></span>
                    <h5 class="fw-medium mb-3">Are you sure to delete file?</h5>
                    <div class="d-flex">
                        <button type="button" class="btn btn-sm btn-light me-2 w-100" data-bs-dismiss="modal">Cancel</button>
                        <router-link to="/applications/file-manager" class="btn btn-sm btn-primary w-100">Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end modal -->
</template>

<script>
import Quill from "quill";
import "quill/dist/quill.snow.css";

export default{
    data(){
        return{
             content: "",
        }
    },
    mounted() {
        this.initQuill();
    },
    methods: {
        initQuill() {
        const quill = new Quill(this.$refs.editorRef, {
            theme: "snow",
            modules: {
            toolbar: [
                [{ header: [1, 2, false] }],
                ["bold", "italic", "underline"],
                ["image", "code-block"],
            ],
            },
        });

        quill.on("text-change", () => {
            this.content = quill.root.innerHTML;
        });
        },
    },
}
</script>