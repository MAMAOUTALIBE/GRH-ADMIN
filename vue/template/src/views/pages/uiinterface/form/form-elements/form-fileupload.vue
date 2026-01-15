<template>
  <layouts-header></layouts-header>
  <layouts-sidebar></layouts-sidebar>
  <!-- ========================
			Start Page Content
		========================= -->

  <div class="page-wrapper">
    <!-- Start Content -->
    <div class="content pb-0">
      <!-- Page Header -->
      <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 pb-3">
        <div class="flex-grow-1">
          <h5 class="fw-bold mb-0">File Uploads</h5>
        </div>
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
            <li class="breadcrumb-item d-flex align-items-center">
              <router-link to="/dashboard/"
                ><i class="ti ti-home me-1"></i>Home</router-link
              >d
            </li>
            <li class="breadcrumb-item d-flex align-items-center">
              <a href="javascript:void(0);">Forms</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">File Uploads</li>
          </ol>
        </nav>
      </div>
      <!-- End Page Header -->

      <div class="card">
        <div class="card-header">
          <h5 class="card-title">Dropzone File Upload</h5>
        </div>
        <div class="card-body">
          <p class="text-muted">
            DropzoneJS is an open source library that provides drag’n’drop file uploads
            with image previews.
          </p>
          <form
            action="/"
            method="post"
            class="dropzone"
            id="myAwesomeDropzone"
            data-plugin="dropzone"
            data-previews-container="#file-previews"
            data-upload-preview-template="#uploadPreviewTemplate"
          >
            <div class="fallback">
              <input name="file" type="file" multiple />
            </div>
            <div class="dz-message needsclick">
              <i class="ti ti-cloud-upload h1 text-muted"></i>
              <h3>Drop files here or click to upload.</h3>
              <span class="text-muted fs-13"
                >(This is just a demo dropzone. Selected files are
                <strong>not</strong> actually uploaded.)</span
              >
            </div>
          </form>

          <!-- Preview -->
          <div class="dropzone-previews" id="file-previews"></div>
        </div>
        <!-- end card-body -->
      </div>
      <!-- end card -->

      <!-- file preview template -->
      <div class="d-none" id="uploadPreviewTemplate">
        <div class="card mt-2 mb-0 shadow-none border">
          <div class="p-2">
            <div class="row align-items-center">
              <div class="col-auto">
                <img
                  data-dz-thumbnail
                  src="#"
                  class="avatar-sm rounded bg-light"
                  alt=""
                />
              </div>
              <div class="col ps-0">
                <a href="javascript:void(0);" class="text-muted fw-bold" data-dz-name></a>
                <p class="mb-0" data-dz-size></p>
              </div>
              <div class="col-auto">
                <!-- Button -->
                <a href="" class="btn btn-link btn-lg text-muted" data-dz-remove>
                  <i class="ti ti-x"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <!-- end card -->
      </div>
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
export default {
  data() {
    return {
      title: "Home",
      text: "File Upload",
    };
  },
};
</script>
