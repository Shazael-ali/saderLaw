<script
    setup
    lang="ts"
>
import { api } from "@/lib/api";
import { translate } from "@/lib/metadata";
import { successToast } from "@/modules/bootstrap/lib/toast";
import PhoneInput from "@/modules/form/components/PhoneInput.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { EmailRule } from "@/modules/form/rules/email";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
import FileInput from "@/modules/upload/components/form/FileInput.vue";
import SelectFile from "@/modules/upload/components/SelectFile.vue";
import { nextTick, onMounted, onUnmounted } from "vue";
class email extends Model {
    get name (): Field {
        return this.field('name', translate('Name'), this.initData?.name ?? "");
    }
    get surname (): Field {
        return this.field('surname', translate('Surname'), this.initData?.name ?? "");
    }

    get email (): Field {
        return this.field('email', translate('Email'), this.initData?.email ?? "");
    }
    get mobile (): Field {
        return this.field('mobile', translate('Phone Number'), this.initData?.mobile ?? "");
    }
    get msg (): Field {
        return this.field('message', translate('How Can We Help You ?'), this.initData?.msg ?? "");
    }
    get file (): Field {
        return this.field('file', translate('appload your file'), this.initData?.file ?? "");
    }
    get rules (): any[] {
        return [
            [[this.name, this.surname, this.email, this.mobile, this.msg], StringRule],
            [[this.name, this.surname, this.email, this.mobile, this.msg], RequiredRule],
            [[this.email], EmailRule]
        ];
    }
}
const [model, newModel, destroyModel] = createModel<email>(email);
const send = () => {
    model.value?.validate().then((valid) => {
        if (valid) {
            const formData = { ...model.value?.data };
            api().post('/form/send-form', { formData }).then((res) => {
                console.log(res)
                successToast(translate('success'));
                destroyModel();
                nextTick(() => {
                    newModel();
                });
            });
        }
    });
};
onMounted(() => {
    newModel();
})
onUnmounted(() => {
    destroyModel();
})

</script>
<template>
    <div>

        <form
            v-if="model"
            @submit.prevent="send"
            class="form-inline"
        >
            <div class="row g-3 my-2">
                <div class="col-md-6">
                    <StringInput
                        :field="model.name"
                        class="inputStyle"
                    />

                </div>
                <div class="col-md-6">
                    <StringInput
                        :field="model.surname"
                        class="inputStyle"
                    />

                </div>
            </div>

            <div class="row g-3 my-2">
                <div class="col-md-6">
                    <StringInput
                        :field="model.email"
                        class="inputStyle"
                    />


                </div>
                <div class="col-md-6">

                    <PhoneInput
                        :field="model.mobile"
                        class="inputStyle"
                        default-country="lb"
                        defaultCallingCode="961"
                    />

                </div>
            </div>

            <div class="mb-4 my-2">
                <TextInput
                    :field="model.msg"
                    class="inputStyle height-text"
                />
            </div>
            <div class="row">
                <div class="col-md-9">
                    <div class="container-confirmation">
                        <span class="confirm">By submitting this form, i confirm that i have read the Sader & Associates</span>
                        <span class="privacy">Privacy Statement</span>
                    </div>
                </div>
                <div class="col-md-3 ">
                    <div class="button">
                        <button
                            type="submit"
                            class="submit"
                        >
                            SUBMIT

                        </button>
                    </div>

                </div>
            </div>
            <div class="row">
                <div>
                    <SelectFile
                        :field="model.file"
                        style="padding-top: 57px;"
                    />
                </div>



            </div>
        </form>



    </div>
</template>
<style lang="scss">
@import "@scss/bootstrap";

.form-inline {
    .inputStyle {
        border: 0;
        background-color: #F5F5F5;
        border-radius: 9px;
    }

    .height-text {
        height: 132px;
    }

    .container-confirmation {
        @include xs {
            text-align: center;
        }

        .confirm {
            font-weight: 300;
            font-size: 14px;
            line-height: 30px;

            @include xs {
                line-height: 15px;
            }

        }

        .privacy {
            padding-left: 7px;
            color: $primary;
            font-size: 14px;
            font-weight: 600;

        }


    }


    .button {
        display: flex;
        justify-content: flex-end;

        .submit {
            width: 100%;
            width: 100;
            border: 0;
            height: 35px;

            border-radius: 10px;
            text-align: center;
            font-size: 14px;
            color: #fff;
            font-weight: 500;
            background-color: #8b2233;

            @include max-screen(767px) {
                margin: 10px auto;


            }
        }
    }

}






// .maps-section {
//     overflow-y: hidden !important;
//     overflow-x: hidden !important;
//     position: relative;
//     height: 600px;

//     .maps-col {
//         padding-top: 20px !important;
//         position: absolute !important;
//         right: -5%;
//         top: 5%;

//         @media (max-width: 767px) {
//             width: 440px !important;
//             display: none !important;
//             right: -15% !important;
//         }
//     }

//     .form-col {
//         padding-top: 30px;
//         margin-left: 50px;
//         position: relative;
//         width: 600px;
//         height: fit-content;

//         .input-n-area {
//             width: 600px;
//             height: 50px;
//             border-radius: 0px 0px 30px 0px;
//             margin-bottom: 20px !important;
//             border: solid 1px #DEDEDE;
//         }

//         .input-m-area {
//             width: 600px;
//             height: 210px;
//             border-radius: 0px 0px 30px 0px;
//             margin-bottom: 0px !important;
//             border: solid 1px #DEDEDE;
//             resize: none !important;
//         }

//         .sub-contact {
//             border-radius: 0px 0px 30px 0px !important;
//             background: #E43D30;
//             color: #fff;
//             font-family: "Hanken Grotesk";
//             font-size: 15px;
//             font-style: normal;
//             font-weight: 400;
//             line-height: normal;
//             letter-spacing: 1.5px;
//             border: 0;
//             width: 190px;
//             height: 50px;
//             position: absolute;
//             bottom: 5px;
//             right: 0;
//         }
//     }

//     .formh1 {
//         margin-left: 50px;
//         font-size: 32px !important;
//         margin-bottom: 60px !important;
//         letter-spacing: 2px;
//         font-weight: 400 !important;
//         margin-bottom: 30px !important;
//     }
// }
</style>
