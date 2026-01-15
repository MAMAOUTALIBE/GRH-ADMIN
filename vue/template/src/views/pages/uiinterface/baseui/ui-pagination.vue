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
          <h5 class="fw-bold mb-0">Pagination</h5>
        </div>

        <nav aria-label="breadcrumb">
          <ol class="breadcrumb breadcrumb-divide p-0 mb-0">
            <li class="breadcrumb-item d-flex align-items-center">
              <router-link to="/dashboard/"
                ><i class="ti ti-home me-1"></i>Home</router-link
              >
            </li>
            <li class="breadcrumb-item d-flex align-items-center">
              <a href="javascript:void(0);">Base Ui</a>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Pagination</li>
          </ol>
        </nav>
      </div>
      <!-- End Page Header -->

      <!-- start row -->
      <div class="row">
        <div class="col-xl-6">
          <div class="card card-h-100">
            <div class="card-header">
              <h5 class="card-title">Default Pagination</h5>
            </div>

            <div class="card-body">
              <p>
                Simple pagination inspired by Rdio, great for apps and search results.
              </p>

              <nav>
                <ul class="pagination mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Disabled and Active States</h5>
            </div>

            <div class="card-body">
              <p>
                Pagination links are customizable for different circumstances. Use
                <code>.disabled</code> for links that appear un-clickable and
                <code>.active</code> to indicate the current page.
              </p>

              <nav aria-label="...">
                <ul class="pagination mb-0">
                  <li class="page-item disabled">
                    <a class="page-link" href="#" tabindex="-1">Previous</a>
                  </li>
                  <li class="page-item"><a class="page-link" href="#">1</a></li>
                  <li class="page-item active" aria-current="page">
                    <a class="page-link" href="#">2</a>
                  </li>
                  <li class="page-item"><a class="page-link" href="#">3</a></li>
                  <li class="page-item">
                    <a class="page-link" href="#">Next</a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Alignment</h5>
            </div>

            <div class="card-body">
              <p>Change the alignment of pagination components with flexbox utilities.</p>

              <nav aria-label="Page navigation example">
                <ul class="pagination justify-content-center">
                  <li class="page-item disabled">
                    <a class="page-link" href="javascript: void(0);" tabindex="-1"
                      >Previous</a
                    >
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">Next</a>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Page navigation example">
                <ul class="pagination justify-content-end">
                  <li class="page-item disabled">
                    <a class="page-link" href="javascript: void(0);" tabindex="-1"
                      >Previous</a
                    >
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">Next</a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Sizing</h5>
            </div>

            <div class="card-body">
              <p>
                Add <code> .pagination-lg</code> or <code> .pagination-sm</code> for
                additional sizes.
              </p>

              <nav>
                <ul class="pagination pagination-lg">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul class="pagination pagination-sm mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Custom Icon Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-boxed</code> for rounded pagination.</p>

              <nav>
                <ul class="pagination pagination-boxed">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i class="ti ti-chevron-left"></i>
                    </a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i class="ti ti-chevron-right align-middle"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul class="pagination pagination-boxed">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i data-lucide="arrow-left"></i>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i data-lucide="arrow-right"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul class="pagination pagination-boxed mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <iconify-icon
                        icon="solar:arrow-left-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <iconify-icon
                        icon="solar:arrow-right-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Boxed Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-boxed</code> for rounded pagination.</p>

              <nav>
                <ul class="pagination pagination-sm pagination-boxed">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>

                <ul class="pagination pagination-boxed">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>

                <ul class="pagination pagination-lg pagination-boxed mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row  -->
      <div class="row">
        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Rounded Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-rounded</code> for rounded pagination.</p>

              <nav>
                <ul class="pagination pagination-rounded pagination-boxed mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <span aria-hidden="true">&laquo;</span>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <span aria-hidden="true">&raquo;</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Soft Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-rounded</code> for rounded pagination.</p>

              <nav>
                <ul class="pagination pagination-soft-primary pagination-boxed mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i class="ti ti-chevron-left"></i>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i class="ti ti-chevron-right"></i>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->
      </div>
      <!-- end row -->

      <!-- start row -->
      <div class="row">
        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Custom Color Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-boxed</code> for rounded pagination.</p>
              <nav>
                <ul class="pagination pagination-boxed pagination-primary">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i class="ti ti-chevron-left"></i>
                    </a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i class="ti ti-chevron-right align-middle"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul class="pagination pagination-boxed pagination-secondary">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i data-lucide="arrow-left"></i>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i data-lucide="arrow-right"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul class="pagination pagination-boxed pagination-dark mb-0">
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <iconify-icon
                        icon="solar:arrow-left-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <iconify-icon
                        icon="solar:arrow-right-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
        </div>
        <!-- end col -->

        <div class="col-xl-6">
          <div class="card">
            <div class="card-header">
              <h5 class="card-title">Gradient Color Pagination</h5>
            </div>

            <div class="card-body">
              <p>Add <code> .pagination-boxed</code> for rounded pagination.</p>

              <nav>
                <ul
                  class="pagination pagination-boxed pagination-gradient pagination-primary"
                >
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i class="ti ti-chevron-left"></i>
                    </a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i class="ti ti-chevron-right align-middle"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul
                  class="pagination pagination-boxed pagination-secondary pagination-gradient"
                >
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <i data-lucide="arrow-left"></i>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <i data-lucide="arrow-right"></i>
                    </a>
                  </li>
                </ul>
              </nav>

              <nav>
                <ul
                  class="pagination pagination-boxed pagination-dark pagination-gradient mb-0"
                >
                  <li class="page-item">
                    <a
                      class="page-link"
                      href="javascript: void(0);"
                      aria-label="Previous"
                    >
                      <iconify-icon
                        icon="solar:arrow-left-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">1</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">2</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">3</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);">4</a>
                  </li>
                  <li class="page-item active">
                    <a class="page-link" href="javascript: void(0);">5</a>
                  </li>
                  <li class="page-item">
                    <a class="page-link" href="javascript: void(0);" aria-label="Next">
                      <iconify-icon
                        icon="solar:arrow-right-line-duotone"
                        class="fs-18"
                      ></iconify-icon>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <!-- end card body -->
          </div>
          <!-- end card -->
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
export default {
  data() {
    return {
      title: "Home",
      text: "Pagination",
    };
  },
};
</script>
