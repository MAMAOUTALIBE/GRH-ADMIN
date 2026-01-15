<template>
  <!-- Begin Wrapper -->
  <div class="auth-bg position-relative overflow-hidden">
    <!-- Start Content -->
    <div class="container-fuild position-relative z-1">
      <div class="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
        <!-- start row -->
        <div
          class="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap py-3"
        >
          <div class="col-lg-4 mx-auto">
            <Form
              @submit="onSubmit"
              :validation-schema="schema"
              v-slot="{ errors }"
              class="d-flex justify-content-center align-items-center"
            >
              <div
                class="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill"
              >
                <div class="mx-auto mb-4 text-center">
                  <img
                    src="@/assets/img/logo.svg"
                    class="img-fluid"
                    width="100"
                    alt="Logo"
                  />
                </div>
                <div class="card border-0 p-lg-3 rounded-4">
                  <div class="card-body">
                    <div class="text-center mb-3">
                      <h5 class="mb-1 fw-bold">Register</h5>
                      <p class="mb-0">Please enter your details to create account</p>
                    </div>
                    <div class="mb-3">
                      <label class="form-label">Full Name</label>
                      <div class="input-group input-group-flat">
                        <span class="input-group-text">
                          <i class="ti ti-user fs-14 text-dark"></i>
                        </span>
                        <input
                          type="text"
                          class="form-control"
                          placeholder="Enter Name"
                        />
                      </div>
                    </div>
                    <div class="mb-3">
                      <label class="form-label">Email Address</label>
                      <div class="input-group input-group-flat">
                        <span class="input-group-text">
                          <i class="ti ti-mail fs-14 text-dark"></i>
                        </span>
                        <Field
                          name="email"
                          type="text"
                          value=""
                          class="form-control"
                          placeholder="Enter Email Address"
                          :class="{ 'is-invalid': errors.email }"
                        />
                      </div>
                      <div class="mt-2">
                        <div class="invalid-feedback">{{ errors.email }}</div>
                        <div class="emailshow text-danger" id="email"></div>
                      </div>
                    </div>
                    <div class="mb-3">
                      <label class="form-label">Password</label>
                      <div class="input-group input-group-flat">
                        <span class="input-group-text">
                          <i class="ti ti-lock-open fs-14 text-dark"></i>
                        </span>
                        <Field
                          name="password"
                          :type="showPassword ? 'text' : 'password'"
                          class="pass-input form-control ps-1"
                          placeholder="****************"
                          :class="{ 'is-invalid': errors.password }"
                        />
                        <span
                          @click="toggleShow"
                          class="toggle-password input-group-text fs-14 text-dark"
                          :class="{
                            'ti ti-eye': showPassword,
                            'ti ti-eye-off': !showPassword,
                          }"
                        >
                        </span>
                      </div>
                      <div class="invalid-feedback">{{ errors.password }}</div>
                      <div class="emailshow text-danger" id="password"></div>
                    </div>
                    <div class="mb-3">
                      <label class="form-label">Confirm Password</label>
                      <div class="input-group input-group-flat">
                        <span class="input-group-text">
                          <i class="ti ti-lock-open fs-14 text-dark"></i>
                        </span>
                        <Field
                          name="confirmpassword"
                          :type="showPassword1 ? 'text' : 'password'"
                          class="pass-input2 form-control ps-1"
                          placeholder="****************"
                          :class="{ 'is-invalid': errors.confirmpassword }"
                        />
                        <span
                          @click="toggleShow1"
                          class="toggle-password2 input-group-text fs-14 text-dark"
                          :class="{
                            'ti ti-eye': showPassword1,
                            'ti ti-eye-off': !showPassword1,
                          }"
                        >
                        </span>
                      </div>
                      <div class="invalid-feedback">
                        {{ errors.confirmpassword }}
                      </div>
                      <div class="emailshow text-danger" id="confirmpassword"></div>
                    </div>
                    <div class="form-check form-check-md mb-3">
                      <input class="form-check-input" id="remember_me" type="checkbox" />
                      <label for="remember_me" class="form-check-label mt-0 text-body"
                        >I agree to the
                        <a
                          href="javascript:void(0);"
                          class="text-decoration-underline text-primary"
                        >
                          Terms of Service</a
                        >
                        &amp;
                        <a
                          href="javascript:void(0);"
                          class="text-decoration-underline text-primary"
                          >Privacy Policy
                        </a>
                      </label>
                    </div>
                    <div class="mb-2">
                      <button type="submit" class="btn btn-primary w-100">
                        Register
                      </button>
                    </div>
                    <div class="login-or position-relative mb-3">
                      <span class="span-or fs-12">OR</span>
                    </div>
                    <div class="mb-3">
                      <div
                        class="d-flex align-items-center justify-content-center flex-wrap"
                      >
                        <div class="text-center me-2 flex-fill">
                          <a
                            href="javascript:void(0);"
                            class="br-10 p-1 btn btn-outline-light border d-flex align-items-center justify-content-center"
                          >
                            <img
                              class="img-fluid m-1"
                              src="@/assets/img/icons/facebook-logo.svg"
                              alt="Facebook"
                            />
                          </a>
                        </div>
                        <div class="text-center me-2 flex-fill">
                          <a
                            href="javascript:void(0);"
                            class="br-10 p-1 btn btn-outline-light border d-flex align-items-center justify-content-center"
                          >
                            <img
                              class="img-fluid m-1"
                              src="@/assets/img/icons/google-logo.svg"
                              alt="Google"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                    <div class="text-center">
                      <h6 class="fw-normal fs-14 text-dark mb-0">
                        Already have an account yet?
                        <router-link to="/" class="hover-a">Login</router-link>
                      </h6>
                    </div>
                  </div>
                  <!-- end card body -->
                </div>
                <!-- end card -->
              </div>
            </Form>
          </div>
          <!-- end col -->
        </div>
        <!-- end row -->
      </div>
    </div>
    <!-- End Content -->
  </div>
  <!-- End Wrapper -->
</template>
<script>
import { ref } from "vue";
import { Form, Field } from "vee-validate";
import * as Yup from "yup";
import { router } from "@/routes";
export default {
  data() {
    return {
      showPassword: false,
      showPassword1: false,
      password: null,
    };
  },
  components: {
    /* eslint-disable vue/no-reserved-component-names */
    Form,
    Field,
  },
  computed: {
    buttonLabel() {
      return this.showPassword ? "Hide" : "Show";
    },
    buttonLabel1() {
      return this.showPassword1 ? "Hide" : "Show";
    },
  },
  methods: {
    toggleShow() {
      this.showPassword = !this.showPassword;
    },
    toggleShow1() {
      this.showPassword1 = !this.showPassword1;
    },
  },
  setup() {
    // eslint-disable-next-line no-unused-vars
    const showPassword = ref(false);
    // eslint-disable-next-line no-unused-vars
    const emailError = ref("");
    // eslint-disable-next-line no-unused-vars
    const passwordError = ref("");

    const schema = Yup.object().shape({
      email: Yup.string().required("Email is required").email("Email is invalid"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirmpassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Confirm password is required"),
    });

    const onSubmit = (values) => {
      if (values.password === values.confirmpassword) {
        let Rawdata = localStorage.getItem("storedData");
        let Pdata = [];
        Pdata = JSON.parse(Rawdata);
        const Eresult = Pdata.find(({ email }) => email == values.email);
        if (Eresult) {
          document.getElementById("email").innerHTML = "This email are already exist";
        } else {
          Pdata.push(values);
          const jsonData = JSON.stringify(Pdata);
          router.push("/");
          localStorage.setItem("storedData", jsonData);
        }
      } else {
        document.getElementById("confirmpassword").innerHTML = "Password not matching";
      }
    };

    return {
      schema,
      onSubmit,
    };
  },
};
</script>
