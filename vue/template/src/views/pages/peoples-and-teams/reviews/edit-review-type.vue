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
            <h6 class="mb-3 fs-14">
              <router-link to="/review-types"
                ><i class="ti ti-arrow-left me-1"></i>Reviews</router-link
              >
            </h6>
            <form>
              <div class="card rounded-0">
                <div class="card-header">
                  <h6 class="fw-bold mb-0">Setup</h6>
                </div>
                <!-- end card header -->
                <div class="card-body pb-0">
                  <!-- start row -->
                  <div class="row">
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Name <span class="text-danger">*</span></label
                        >
                        <input
                          type="text"
                          class="form-control"
                          value="Appraisal Review"
                        />
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Begin On <span class="text-danger">*</span></label
                        >
                        <div class="input-group w-auto input-group-flat">
                          <input
                            type="text"
                            class="form-control"
                            data-provider="flatpickr"
                            data-date-format="d M, Y"
                            value="14/04/2025"
                          />
                          <span class="input-group-text">
                            <i class="ti ti-calendar"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Completion On <span class="text-danger">*</span></label
                        >
                        <div class="input-group w-auto input-group-flat">
                          <input
                            type="text"
                            class="form-control"
                            data-provider="flatpickr"
                            data-date-format="d M, Y"
                            value="17/04/2025"
                          />
                          <span class="input-group-text">
                            <i class="ti ti-calendar"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Frequency <span class="text-danger">*</span></label
                        >
                        <vue3-select
                          v-model="selected"
                          :options="Freqs"
                          placeholder="Select"
                        />
                      </div>
                    </div>
                    <!-- end col -->
                  </div>
                  <!-- end row -->
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="card rounded-0">
                <div class="card-header">
                  <h6 class="fw-bold mb-0">Participants</h6>
                </div>
                <!-- end card header -->
                <div class="card-body pb-0">
                  <!-- start row -->
                  <div class="row">
                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label">Reviewee</label>
                        <vue3-select
                          v-model="selectedOne"
                          :options="AdReview"
                          placeholder="Select"
                        />
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-6">
                      <div class="mb-3">
                        <label class="form-label">Reviewer</label>
                        <vue3-select
                          v-model="selectedTwo"
                          :options="AdReviewer"
                          placeholder="Select"
                        />
                      </div>
                    </div>
                    <!-- end col -->
                  </div>
                  <!-- end row -->
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="card rounded-0">
                <div class="card-header">
                  <h6 class="fw-bold mb-0">Form</h6>
                </div>
                <!-- end card header -->
                <div class="card-body">
                  <div class="add-new-question">
                    <div class="mb-3">
                      <label class="form-label">Question</label>
                      <textarea rows="3" class="form-control bg-white"></textarea>
                    </div>
                  </div>
                  <div class="mt-1">
                    <a href="#" class="link-primary add-question">Add a Question</a>
                  </div>
                </div>
                <!-- end card body -->
              </div>
              <!-- end card -->

              <div class="d-flex align-items-center justify-content-end">
                <button type="button" class="btn btn-light me-2">Cancel</button>
                <button type="submit" class="btn btn-primary">Add Review</button>
              </div>
            </form>
            <!-- end form -->
          </div>
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->
    </div>
    <!-- End Content -->

    <!-- Footer Start -->
    <div
      class="footer d-flex align-items-center justify-content-between flex-column flex-sm-row row-gap-2 border-top py-2 px-3"
    >
      <p class="text-dark mb-0">
        2025 &copy; <a href="javascript:void(0);" class="link-primary">Dleo HR</a>, All
        Rights Reserved
      </p>
      <p class="text-dark mb-0">
        Design & Developed by
        <a href="https://dreamstechnologies.com/" target="_blank" class="link-primary"
          >Dreams Technologies</a
        >
      </p>
    </div>
    <!-- Footer End -->
  </div>

  <!-- ========================
			End Page Content
		========================= -->
</template>
<script>
import { ref } from "vue";
const valueOne = ref();
const valueTwo = ref();
export default {
  data() {
    return {
      valueOne,
      valueTwo,
      selected: "3 Months",
      selectedOne: "Everyone",
      selectedTwo: "John Carter",
      Freqs: [
        { label: "Select", value: "Select" },
        { label: "3 Months", value: "3 Months" },
        { label: "4 Months", value: "4 Months" },
        { label: "5 Months", value: "5 Months" },
        { label: "6 Months", value: "6 Months" },
      ],
      AdReview: [
        { label: "Select", value: "Select" },
        { label: "Everyone", value: "Everyone" },
      ],
      AdReviewer: [
        { label: "Select", value: "Select" },
        { label: "John Carter", value: "John Carter" },
        { label: "Michael Johnson", value: "Michael Johnson" },
        { label: "David Anderson", value: "David Anderson" },
        { label: "Robert Thomas", value: "Robert Thomas" },
      ],
    };
  },
};
</script>
