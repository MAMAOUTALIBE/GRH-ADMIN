<template>
    <layouts-header></layouts-header>
    <layouts-sidebar></layouts-sidebar>

    <!-- ========================
        Start Page Content
    ========================= -->
        
    <div class="page-wrapper">

        <!-- Start Content -->
        <div class="content">

            <!-- Start Page Header -->
            <div class="d-flex align-items-sm-center flex-sm-row flex-column gap-2 mb-3">
                <div class="flex-grow-1">
                    <h6 class="fw-bold mb-0 d-flex align-items-center"><router-link to="/invoice/invoice-list" class=""><i class="ti ti-chevron-left me-1 fs-14"></i>Invoices</router-link></h6>
                </div>
            </div>
            <!-- End Page Header -->

            <div class="card rounded-0 mb-0">
                <div class="card-header">
                    <h6 class="fw-bold m-0"> New Invoice </h6>
                </div> <!-- end card-header -->

                <form>
                    <div class="card-body">

                        <!-- start row -->
                        <div class="row">
                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Patient Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div> 
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Email <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control">
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Customer <span class="text-danger">*</span></label>
                                    <vue3-select v-model="selected" :options="Customer" placeholder="Select" />
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Tax <span class="text-danger">*</span></label>
                                    <vue3-select v-model="selectedOne" :options="Tax" placeholder="Select" />
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Invoice Date <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <a-date-picker v-model="valueOne" class="form-control" placeholder="dd/mm/yyyy" />
                                    </div>
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Due Date <span class="text-danger">*</span></label>
                                    <div class="input-group w-auto input-group-flat">
                                        <a-date-picker v-model="valueTwo" class="form-control" placeholder="dd/mm/yyyy" />
                                    </div>
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Patient Address <span class="text-danger">*</span></label>
                                    <div class="input-group">
                                        <textarea class="form-control" rows="3"></textarea>
                                    </div>
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Billing Address <span class="text-danger">*</span></label>
                                    <div class="input-group">
                                        <textarea class="form-control" rows="3"></textarea>
                                    </div>
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Payment Method <span class="text-danger">*</span></label>
                                    <vue3-select v-model="selectedTwo" :options="PaymentMethod" placeholder="Select" />
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-6 col-md-6">
                                <div class="mb-3">
                                    <label class="form-label">Payment Status <span class="text-danger">*</span></label>
                                    <vue3-select v-model="selectedThree" :options="PaymentStatus" placeholder="Select" />
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-12 col-md-12">

                                <div class="mb-3">
                                    <table class="table invoice-table border">
                                        <thead>
                                            <tr>
                                                <th>Item</th>
                                                <th>Description</th>
                                                <th>Unit Cost</th>
                                                <th>Qty</th>
                                                <th>Amount</th>
                                                <th></th>
                                            </tr>
                                        </thead>

                                        <tbody class="invoices-list">
                                            <tr v-for="(invoice, index) in invoices" :key="index" class="invoices-list-item">
                                                <td><input type="text" class="form-control" v-model="invoice.item"></td>
                                                <td><input type="text" class="form-control" v-model="invoice.description"></td>
                                                <td><input type="number" class="form-control" v-model.number="invoice.unitCost"></td>
                                                <td><input type="number" class="form-control" v-model.number="invoice.qty"></td>
                                                <td><input type="text" class="form-control" readonly :value="(invoice.unitCost * invoice.qty).toFixed(2)"></td>
                                                <td><button class="btn remove-invoices btn-sm border shadow-sm p-2 d-flex align-items-center justify-content-center rounded fs-14" @click="removeInvoice(index)"> <i class="ti ti-trash"></i> </button></td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <a href="#" @click="addInvoice" class="btn add-invoices border-0 text-dark d-felx align-items-center fs-14"> <i class="ti ti-circle-plus text-primary me-1"></i> Add Invoice</a>
                                                </td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                                <td></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                    
                            </div> <!-- end col -->

                            <div class="col-lg-8 col-md-8"></div> <!-- end col -->

                            <div class="col-lg-4">
                                <div class="">
                                    <div class="d-flex align-items-center justify-content-between mb-2">
                                        <h6 class="fs-14 fw-normal text-dark">Amount</h6>
                                        <h6 class="fs-14 fw-semibold text-dark">$0</h6>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-2">
                                        <h6 class="fs-14 fw-normal text-dark">Tax (0%)</h6>
                                        <h6 class="fs-14 fw-semibold text-dark">$0</h6>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-2">
                                        <h6 class="fs-14 fw-normal text-dark">Discount</h6>
                                        <h6 class="fs-14 fw-semibold text-dark">
                                            <vue3-select class="select form-control-sm rounded" v-model="selectedFour" :options="Discount" />
                                        </h6>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                                        <h6 class="fs-14 fw-normal text-dark d-flex align-items-center">
                                            <label class="d-flex align-items-center form-switch ps-1">
                                                <input class="form-check-input m-0 me-2" type="checkbox" checked="">
                                            </label>
                                            Round Off Total
                                        </h6>
                                        <h6 class="fs-14 fw-semibold text-dark">$0</h6>
                                    </div>
                                    <div class="d-flex align-items-center justify-content-between mb-2">
                                        <h6 class="fs-18 fw-bold">Total (USD)</h6>
                                        <h6 class="fs-18 fw-bold">$0</h6>
                                    </div>
                                </div>
                            </div> <!-- end col -->

                            <div class="col-lg-12 col-md-12">
                                <div>
                                    <label class="form-label">Other Information <span class="text-danger">*</span></label>
                                    <div class="input-group">
                                        <textarea rows="3"  class="form-control "></textarea>
                                    </div>
                                </div> 
                            </div> <!-- end col -->
                        </div>
                        <!-- end row -->
                    </div> <!-- end card-body -->
                    <div class="card-footer">
                        <div class="d-flex gap-2 align-items-center justify-content-end mb-0">
                            <button type="button" class="btn btn-light">Cancel</button>
                            <button type="submit" class="btn btn-primary">Add Invoice</button>
                        </div>
                    </div> <!-- end card footer -->
                </form>
            </div> <!-- end card --> 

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
const valueTwo = ref();
export default {
    data(){
        return{
            valueOne,
            valueTwo,
            selected: null,
            selectedOne: null,
            selectedTwo: null,
            selectedThree: null,
            selectedFour: "0%",
            Customer: [
                { label: "Anthony Lewis", value: "Anthony Lewis" },
                { label: "Brian Villalobos", value: "Brian Villalobos" },
                { label: "Harvey Smith", value: "Harvey Smith" },
                { label: "Stephan Peralt", value: "Stephan Peralt" },
            ],
            Tax: [
                { label: "GST", value: "GST" },
                { label: "VAT", value: "VAT" },
                { label: "Professional", value: "Professional" },
                { label: "Income", value: "Income" },
            ],
            PaymentMethod: [
                { label: "PayPal", value: "PayPal" },
                { label: "Options Enhanced", value: "Options Enhanced" },
                { label: "Cheque", value: "Cheque" },
            ],
            PaymentStatus: [
                { label: "Inporgress", value: "Inporgress" },
                { label: "Completed", value: "Completed" },
                { label: "Pending", value: "Pending" },
            ],
            Discount: [
                { label: "0%", value: "0%" },
                { label: "1%", value: "1%" },
                { label: "2%", value: "2%" },
                { label: "3%", value: "3%" },
                { label: "4%", value: "4%" },
            ],
            invoices: [
                {
                    item: "",
                    description: "",
                    unitCost: "",
                    qty: "",
                    Amount: "",
                },
            ],
        }
    },
    methods: {
        addInvoice() {
            this.invoices.push({
                item: "",
                description: "",
                unitCost: "",
                qty: "",
                Amount: "",
            });
        },
        removeInvoice(index) {
            this.invoices.splice(index, 1);
        },
    },
}
</script>