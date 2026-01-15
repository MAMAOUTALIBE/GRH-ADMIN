<template>
    <!-- Start Add Note -->
    <div class="modal fade" id="add_note">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title">Add Notes</h6>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Note Title</label>
                                    <input type="text" class="form-control">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Assignee</label>
                                    <vue3-select v-model="selected" :options="AssigSele" placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Tag</label>
                                    <input class="form-control" placeholder="Add new" type="text" data-choices data-choices-limit="3" data-choices-removeItem name="Label">
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Priority</label>
                                    <vue3-select v-model="selectedOne" :options="PrioritySele" placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="input-blocks todo-calendar">
                                    <label class="form-label">Due Date</label>
                                    <div class="input-group input-group-flat">
                                        <a-date-picker v-model="valueOne"  class="form-control" placeholder="DD/MM/YY" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Status</label>
                                    <vue3-select v-model="selectedTwo" :options="StatuSele"  placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-lg-12">
                                <div class="mb-0 summer-description-box">
                                    <label class="form-label">Descriptions</label>
                                    <div class="snow-editor mb-2">
                                        <div ref="editorRefone" class="quill-editor"></div>
                                    </div>
                                    <small>Maximum 60 Characters</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- End Add Note -->

    <!-- Start Edit Note -->
    <div class="modal fade" id="edit-note-units">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h6 class="modal-title">Edit Notes</h6>
                    <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                </div>
                <form>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Note Title</label>
                                    <input type="text" class="form-control" value="Team meet at Starbucks">
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="mb-3">
                                    <label class="form-label">Assignee</label>
                                    <vue3-select v-model="selectedThree" :options="AssigSele" placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Tag</label>
                                    <input class="input-tags form-control" placeholder="Add new" type="text" data-choices data-choices-limit="3" data-choices-removeItem name="Label">
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Priority</label>
                                    <vue3-select v-model="selectedFour" :options="PrioritySele" placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="input-blocks todo-calendar">
                                    <label class="form-label">Due Date</label>                                        
                                    <div class="input-group input-group-flat">
                                        <a-date-picker v-model="valueTwo"  class="form-control" placeholder="DD/MM/YY" />
                                    </div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="mb-3">
                                    <label class="form-label">Status</label>
                                    <vue3-select v-model="selectedTwo" :options="StatuSele"  placeholder="Select" />
                                </div>
                            </div>
                            <div class="col-lg-12">
                                <div class="mb-0 summer-description-box">
                                    <label class="form-label">Descriptions</label>
                                    <div class="snow-editor mb-2">
                                        <div ref="editorRefone" class="quill-editor"></div>
                                    </div>
                                    <small>Maximum 60 Characters</small>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-light me-2" data-bs-dismiss="modal">Cancel</button>
                        <button type="submit" class="btn btn-primary">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <!-- End Edit Note -->

    <!-- Start Delete -->
    <div class="modal fade" id="delete_modal">
        <div class="modal-dialog modal-dialog-centered modal-sm">
            <div class="modal-content">
                <div class="modal-body text-center">
                    <div class="mb-3">
                        <span class="avatar bg-danger"><i class="ti ti-trash fs-24"></i></span>
                    </div>
                    <h6 class="fs-16 mb-1">Delete Confirmation</h6>
                    <p class="mb-3">Are you sure want to delete?</p>
                    <div class="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                        <a href="javascript:void(0);" class="btn btn-light" data-bs-dismiss="modal">Cancel</a>
                        <router-link to="/applications/notes" class="btn btn-danger">Yes, Delete</router-link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End Delete -->

    <!-- Start View Note -->
    <div class="modal fade" id="view-note-units">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="page-wrapper-new p-0">
                    <div class="content">
                        <div class="modal-header">
                            <div class="d-flex align-items-center">
                                <h6 class="modal-title mb-0">Notes</h6>
                            </div>
                            <button type="button" class="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close"><i class="ti ti-x"></i></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-12">
                                    <div>
                                        <h4 class="mb-2">Meet Lisa to discuss project details</h4>
                                        <p>Hiking is a long, vigorous walk, usually on trails or footpaths in the countryside. Walking for pleasure developed in Europe during the eighteenth century. Religious pilgrimages have existed much longer but they involve walking long distances for a spiritual purpose associated with specific religions and also we achieve inner peace while we hike at a local park.</p>
                                        <p class="badge badge-outline-danger d-inline-flex align-items-center mb-0"><i class="ti ti-circle-filled fs-7 me-1"></i> High</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <a href="#" class="btn btn-primary" data-bs-dismiss="modal">Close</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- End View Note -->
</template>

<script>
import Quill from "quill";
import "quill/dist/quill.snow.css";

import { ref } from "vue";
const valueOne = ref();
const valueTwo = ref();
export default {
    data(){
        return{
            valueOne,
            valueTwo,
            selected: null,
            selectedOne: null,
            selectedTwo: null,
            selectedThree: "Active",
            selectedFour: "Medium",
            selectedFive: "Kathleen",
            StatuSele: [
                { label: "Select", value: "Select" },
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
            ],
            PrioritySele: [
                { label: "Select", value: "Select" },
                { label: "Medium", value: "Medium" },
                { label: "High", value: "High" },
                { label: "Low", value: "Low" },
            ],
            AssigSele: [
                { label: "Choose", value: "Choose" },
                { label: "Kathleen", value: "Kathleen" },
                { label: "Gifford", value: "Gifford" },
            ],
        }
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