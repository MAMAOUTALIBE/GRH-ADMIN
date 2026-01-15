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
            <form
              @submit.prevent="submitForm"
              class="digit-group d-flex justify-content-center align-items-center"
            >
              <div
                class="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill"
              >
                <div class="mx-auto mb-5 text-center">
                  <img
                    src="@/assets/img/logo.svg"
                    class="img-fluid"
                    width="100"
                    alt="Logo"
                  />
                </div>
                <div class="card border-0 p-lg-3">
                  <div class="card-body">
                    <div class="text-center mb-3">
                      <h5 class="mb-1 fw-bold">2 Step Verification</h5>
                      <p class="mb-0">
                        Please enter the OTP received to confirm your account ownership. A
                        code has been send to ******doe@example.com
                      </p>
                    </div>
                    <div class="text-center otp-input">
                      <div class="d-flex align-items-center justify-content-center mb-3">
                        <input
                          v-for="(digit, index) in otpDigits"
                          :key="index"
                          :ref="'digit' + index"
                          type="text"
                          class="border rounded text-center fs-26 fw-bold me-3"
                          maxlength="1"
                          inputmode="numeric"
                          pattern="[0-9]*"
                          v-model="otp[index]"
                          @input="onInput(index, $event)"
                          @keydown.backspace="onBackspace(index, $event)"
                        />
                      </div>
                      <div class="d-flex justify-content-center">
                        <div class="mb-3 d-flex align-items-center">
                          <p class="me-4 mb-0">
                            Didn't receive code.
                            <a href="javascript:void(0);" class="text-primary"
                              >Resend Code</a
                            >
                          </p>
                          <span class="text-danger">00:45</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <button type="submit" class="btn btn-primary w-100">Submit</button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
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
export default {
  data() {
    return {
      otp: ["", "", "", ""],
      otpDigits: [0, 1, 2, 3],
    };
  },
  methods: {
    onInput(index, event) {
      const value = event.target.value;

      // Allow only digits
      if (!/^\d$/.test(value)) {
        this.otp[index] = "";
        return;
      }

      // Move to next input
      if (index < this.otp.length - 1) {
        const nextInput = this.$refs[`digit${index + 1}`][0];
        nextInput.focus();
      }
    },
    onBackspace(index, event) {
      if (!this.otp[index] && index > 0) {
        const prevInput = this.$refs[`digit${index - 1}`][0];
        prevInput.focus();
      }
    },
    submitForm() {
      this.$router.push("/reset-password");
    },
  },
};
</script>
