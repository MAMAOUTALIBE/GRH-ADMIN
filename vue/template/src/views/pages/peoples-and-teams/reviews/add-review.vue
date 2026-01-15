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
              <router-link to="/reviews/reviews-list"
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
                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Type <span class="text-danger">*</span></label
                        >
                        <vue3-select
                          v-model="selected"
                          :options="AdRevTy"
                          placeholder="Select"
                        />
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Begin On <span class="text-danger">*</span></label
                        >
                        <div class="input-group w-auto input-group-flat">
                          <a-date-picker
                            v-model:value="valueOne"
                            class="form-control flatpickr-input"
                            placeholder="dd/mm/yyyy"
                          />
                        </div>
                      </div>
                    </div>
                    <!-- end col -->

                    <div class="col-md-4">
                      <div class="mb-3">
                        <label class="form-label"
                          >Review Completion On <span class="text-danger">*</span></label
                        >
                        <div class="input-group w-auto input-group-flat">
                          <a-date-picker
                            v-model:value="valueTwo"
                            class="form-control flatpickr-input"
                            placeholder="dd/mm/yyyy"
                          />
                        </div>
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
                  <div class="mb-3">
                    <label class="form-label"
                      >What key achievements are you most proud of this review
                      period?</label
                    >
                    <textarea rows="3" class="form-control bg-white"></textarea>
                  </div>
                  <div class="mb-3">
                    <label class="form-label"
                      >What new skills have you developed or improved?</label
                    >
                    <textarea rows="3" class="form-control bg-white"></textarea>
                  </div>
                  <div class="mb-3">
                    <label class="form-label"
                      >How well do you collaborate with others?</label
                    >
                    <textarea rows="3" class="form-control bg-white"></textarea>
                  </div>
                  <div>
                    <label class="form-label"
                      >What support do you need to achieve your next career
                      milestone?</label
                    >
                    <textarea rows="3" class="form-control bg-white"></textarea>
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
      selected: null,
      selectedOne: null,
      selectedTwo: null,
      AdRevTy: [
        { label: "Select", value: "Select" },
        { label: "Appraisal Review", value: "Appraisal Review" },
        { label: "Employee Review", value: "Employee Review" },
        { label: "Monthly Review", value: "Monthly Review" },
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
