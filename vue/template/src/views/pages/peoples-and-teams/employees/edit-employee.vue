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
                        <h6 class="mb-3 fs-14"><router-link to="/employees/employees-list"><i class="ti ti-arrow-left me-1"></i>Employees</router-link></h6>
                        <form>

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Basic Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body">

                                    <div>
                                        <label class="form-label">Image</label>
                                        <div class="d-flex align-items-center mb-3">
                                            <div class="avatar avatar-xxl border border-dashed position-relative me-3 flex-shrink-0 p-2">
                                                <div class="d-felx align-items-center">
                                                    <img src="@/assets/img/employees/employee-01.jpg" class="img-fluid" alt="User Img">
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
                                                <label class="form-label">First Name <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="John">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Last Name <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="Carter">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Email <span class="text-danger">*</span></label>
                                                <input type="email" class="form-control" value="john@example.com">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-12">
                                            <div class="form-check">
                                                <input type="checkbox" class="form-check-input" id="customCheck1">
                                                <label class="form-check-label fw-normal" for="customCheck1">Send them an invite email so they can log in immediately</label>
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Employment Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">

                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Country of Employment <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selected" :options="Employment" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Start Date <span class="text-danger">*</span></label>
                                                <div class="input-group w-auto input-group-flat">
                                                    <a-date-picker v-model="valueOne" class="form-control" placeholder="20 Mar 2025" />
                                                </div>
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Job Title <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="Developer">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Employment Type <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedOne" :options="EmploymentType" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->

                                </div> <!-- end card body -->
                            </div>
                            <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Teams and Offices</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">
                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Teams <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedTwo" :options="Teams" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Line Manager <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedThree" :options="Line" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Office Name <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedFour" :options="Office" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->
                                </div> <!-- end card body -->
                            </div> <!-- end card -->

                            <div class="card rounded-0">
                                <div class="card-header">
                                    <h6 class="fw-bold mb-0">Salary Details</h6>
                                </div> <!-- end card header -->
                                <div class="card-body pb-0">
                                    <!-- start row -->
                                    <div class="row">

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Currency <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedFive" :options="Currency" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Amount <span class="text-danger">*</span></label>
                                                <input type="text" class="form-control" value="$4,500">
                                            </div>
                                        </div> <!-- end col -->

                                        <div class="col-md-4">
                                            <div class="mb-3">
                                                <label class="form-label">Frequency <span class="text-danger">*</span></label>
                                                <vue3-select v-model="selectedSix" :options="Frequency" placeholder="Select" />
                                            </div>
                                        </div> <!-- end col -->

                                    </div>
                                    <!-- end row -->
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

export default{
    data(){
        return{
            valueOne,
            selected: "United States of America",
            selectedOne: "Permanent",
            selectedTwo: "React JS",
            selectedThree: "Braun Kelton",
            selectedFour: "Focus Technologies",
            selectedFive: "$",
            selectedSix: "Monthly",
            Employment: [
                { label: "United States of America", value: "United States of America" },
                { label: "Canada", value: "Canada" },
                { label: "Germany", value: "Germany" },
                { label: "France", value: "France" },
            ],
            EmploymentType: [
                { label: "Permanent", value: "Permanent" },
                { label: "Intern", value: "Intern" },
            ],
            Teams: [
                { label: "React JS", value: "React JS" },
                { label: "Android", value: "Android" },
                { label: "Testing", value: "Testing" },
                { label: "Business", value: "Business" },
            ],
            Line: [
                { label: "Braun Kelton", value: "Braun Kelton" },
                { label: "Sarah Michelle", value: "Sarah Michelle" },
                { label: "Daniel Patrick", value: "Daniel Patrick" },
                { label: "Emily Lauren", value: "Emily Lauren" },
            ],
            Office: [
                { label: "Focus Technologies", value: "Focus Technologies" },
                { label: "Prime Wave Solutions", value: "Prime Wave Solutions" },
                { label: "Nextivity Solutions", value: "Nextivity Solutions" },
                { label: "Micronest Technologies", value: "Micronest Technologies" },
            ],
            Currency: [
                { label: "$", value: "$" },
                { label: "€", value: "€" },
                { label: "£", value: "£" },
                { label: "¥", value: "¥" },
            ],
            Frequency: [
                { label: "Monthly", value: "Monthly" },
                { label: "Annualy", value: "Annualy" },
                { label: "Weekly", value: "Weekly" },
                { label: "Daily", value: "Daily" },
            ],
        }
    }
}
</script>