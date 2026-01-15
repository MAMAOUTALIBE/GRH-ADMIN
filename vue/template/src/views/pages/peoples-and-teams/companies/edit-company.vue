<template>
    <layouts-header></layouts-header>
    <layouts-sidebar></layouts-sidebar>

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content">

            <!-- start row -->
            <div class="row">

                <div class="col-lg-10 mx-auto">
                    <div>
                        <h6 class="mb-3 fs-14"><router-link to="/company/companies"><i class="ti ti-arrow-left me-1"></i>Companies</router-link></h6>
                        <form>

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Basic Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body">

                                    <div>
                                        <label class="form-label">Image</label>
                                        <div class="d-flex align-items-center mb-3">
                                            <div class="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0">
                                                <div class="d-felx align-items-center">
                                                    <img src="@/assets/img/company/company-11.svg" class="img-fluid" alt="User Img">
                                                </div>
                                                <div class="position-absolute top-0 end-0 m-1">
                                                    <a href="javascript:void(0);" class="btn btn-soft-danger rounded-pill avatar-badge border-0 fs-12"><i class="ti ti-trash"></i></a>
                                                </div>
                                            </div>
                                            <div class="d-inline-flex flex-column align-items-start">
                                                <div class="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                                                    <i class="ti ti-photo me-1"></i>Change Image
                                                    <input type="file" class="form-control image-sign" multiple>
                                                </div>
                                                <span class="text-dark fs-12">JPG or PNG format, not exceeding 5MB.</span>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Company Name <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="Focus Technologies">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Email <span class="text-danger">*</span></label>
                                                <input type="email" class="form-control" value="contact@nexacore.com">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Phone Number <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="+1 56598 98956">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">VAT Number <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="VT0070">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Register Number <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="FT0070">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Incorporation Date <span class="text-danger">*</span></label>
                                                <div class="input-group w-auto input-group-flat">
                                                     <a-date-picker v-model="valueOne" class="form-control" placeholder="20/09/2010" />
                                                </div>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-12">
                                            <div>
                                                <label class="form-label">Website <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="nexacorecolutions.com">
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Address Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Address Line 1</label>
                                                <input type="text" class="form-control" value="Suite 12B">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Address Line 2</label>
                                                <input type="text" class="form-control" value="Silicon Valley">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Country</label>
                                                <vue3-select v-model="selected" :options="Country" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">State</label>
                                                <vue3-select v-model="selectedOne" :options="State" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">City</label>
                                                <vue3-select v-model="selectedTwo" :options="City" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-6">
                                            <div class="mb-3">
                                                <label class="form-label">Postal Code</label>
                                                <input type="text" class="form-control" value="90069">
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div>
                            <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Policies</h6>
                                </div> <!-- end card header -->
                                <div class="card-body">
                                    <div class="mb-3">
                                        <label class="form-label">Policy Name</label>
                                        <input type="text" class="form-control">
                                    </div>
                                    <div>
                                        <label class="form-label">Upload Document</label>
                                        <div class="file-uploader">
                                            <input type="file" class="form-control">
                                            <a href="#" class="input-file">
                                                <span class="browse-btn">Browse Files</span>
                                                <span class="browse-text">No Files Selected</span>
                                            </a>
                                        </div>
                                    </div>
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="d-flex align-items-center justify-content-end">
                                <button type="button" class="btn btn-light me-2">Cancel</button>
                                <button type="submit" class="btn btn-primary">Save Changes</button>
                            </div>
                            
                        </form> <!-- end form -->

                    </div>
                </div> <!-- end col -->

            </div>
            <!-- end row -->

        </div>
        <!-- End Content -->

        <!-- Footer Start -->
        <div class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3">
            <p class="text-dark mb-0">2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All Rights Reserved</p>
            <p class="text-dark mb-0">Design & Developed by <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary">Dreams Technologies</a></p>
        </div>
        <!-- Footer End -->

    </div>

    <!-- ========================
        End Page Content
    ========================= -->
</template>

<script>
import { ref } from 'vue';
const valueOne = ref();

export default {
    data(){
        return{
            valueOne,
            selected: "United States of America",
            selectedOne: "California",
            selectedTwo: "Los Angeles",
            Country: [
                { label: "United States of America", value: "United States of America" },
                { label: "Canada", value: "Canada" },
                { label: "Germany", value: "Germany" },
                { label: "France", value: "France" },
            ],
            State: [
                { label: "California", value: "California" },
                { label: "New York", value: "New York" },
                { label: "Texas", value: "Texas" },
                { label: "Florida", value: "Florida" },
            ],
            City: [
                { label: "Los Angeles", value: "Los Angeles" },
                { label: "San Diego", value: "San Diego" },
                { label: "Fresno", value: "Fresno" },
                { label: "San Francisco", value: "San Francisco" },
            ],
        }
    }
}
</script>