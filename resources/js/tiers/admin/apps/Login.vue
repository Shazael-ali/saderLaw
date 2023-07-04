<script setup lang="ts">
import Alert from "@/modules/bootstrap/components/Alert.vue";
import Badge from "@/modules/bootstrap/components/Badge.vue";
import Button from "@/modules/bootstrap/components/Button.vue";
import ButtonGroup from "@/modules/bootstrap/components/ButtonGroup.vue";
import ButtonToolbar from "@/modules/bootstrap/components/ButtonToolbar.vue";
import Modal from "@/modules/bootstrap/components/Modal.vue";
import ToggleButton from "@/modules/bootstrap/components/ToggleButton.vue";
import Offcanvas from "@/modules/bootstrap/components/Offcanvas.vue";
import Spinner from "@/modules/bootstrap/components/Spinner.vue";
import { onMounted, ref, h } from "vue";
import Dropdown from "@/modules/bootstrap/components/Dropdown.vue";
import DropdownItem from "@/modules/bootstrap/components/DropdownItem.vue";
import DropdownDivider from "@/modules/bootstrap/components/DropdownDivider.vue";
import DropdownHeader from "@/modules/bootstrap/components/DropdownHeader.vue";
import Progress from "@/modules/bootstrap/components/Progress.vue";
import ProgressStacked from "@/modules/bootstrap/components/ProgressStacked.vue";
import ListGroup from "@/modules/bootstrap/components/ListGroup.vue";
import ListGroupItem from "@/modules/bootstrap/components/ListGroupItem.vue";
import Toast from "@/modules/bootstrap/components/Toast.vue";
import { ToastController } from "@/modules/bootstrap/controllers/toast-controller";
import { Color } from "@/modules/bootstrap/types";
import { ModalController } from "@/modules/bootstrap/controllers/modal-controller";
import { toast, successToast } from "@/modules/bootstrap/lib/toast";
import { vPlaceholder } from "@/modules/bootstrap/directives/placeholder";

const btn = ref<any>(null);
const progress = ref<any>(null);
const progressValue = ref<number>(0);

const createToast = async (color: Color) => {
  // const toast = await ToastController(
  //   {
  //     position: "bottom-end",
  //     color,
  //     title: "Title Here",
  //     autohide: true,
  //     delay: 3000,
  //   },
  //   {
  //     default: () =>
  //       h(
  //         "div",
  //         {
  //           class: "text-warning",
  //         },
  //         "Text Message Here..."
  //       ),
  //   }
  // );
  // toast.open();

  const modal = await ModalController(
    {
      title: "Modal title",
    },
    {
      default: () => h("p", {}, "Paragraph text here..."),
    }
  );
  modal.open();

  successToast("Modal title", "Opened!!!");
};

// const vPlaceholder = placeholder;

onMounted(async () => {
  btn.value?.start?.();
  setInterval(() => {
    if (progressValue.value + 1 > 100) {
      progressValue.value = 0;
    } else {
      progressValue.value++;
    }
  }, 1000);
});
</script>
<template>
  <div
    class="px-5 py-3 w-25 border border-warning"
    v-placeholder:[true]="[3, 5, 2, 4, 5, 6, 1, 3, 1, 7]"
  ></div>
  <div><Spinner color="success" type="grow" small></Spinner> Login X...</div>
  <ButtonToolbar>
    <ButtonGroup class="me-3">
      <Button ref="btn" color="warning" spinner-small> Login </Button>
      <Button outline color="info"> Login </Button>
    </ButtonGroup>
    <ButtonGroup>
      <Button color="primary" @click="createToast('primary')">Button 1</Button>
      <Button color="secondary" @click="createToast('secondary')"
        >Button 2</Button
      >
      <Button color="success" @click="createToast('success')">Button 3</Button>
      <Button
        color="danger"
        class="position-relative"
        @click="createToast('danger')"
        >Button 4<Badge
          bg-color="light"
          color="danger"
          class="position-absolute top-0 start-100 translate-middle"
          >13</Badge
        ></Button
      >
    </ButtonGroup>
  </ButtonToolbar>
  <Alert>
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="danger">
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="warning" dismiss>
    <h4 class="alert-heading">Title Here</h4>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <Alert color="info" dismiss>
    Hello I am an <a href="#" class="alert-link" @click.prevent.stop>alert</a>
  </Alert>
  <ToggleButton color="success">
    <span>Click Me</span>
    <template #content="{ element, closed }">
      <Modal
        title="Modal Title"
        :ref="element"
        @closed="closed"
        fullscreen="lg"
        no-footer
      >
        <p>Modal Content...</p>
      </Modal>
    </template>
  </ToggleButton>
  <ToggleButton color="warning" outline>
    <span>Open Start</span>
    <template #content="{ element, closed }">
      <Offcanvas
        title="Title Here..."
        :ref="element"
        @closed="closed"
        placement="start"
      >
        <p>Offcanavs Content...</p>
      </Offcanvas>
    </template>
  </ToggleButton>
  <ToggleButton color="warning" outline>
    <span>Open End</span>
    <template #content="{ element, closed }">
      <Offcanvas
        title="Title Here..."
        :ref="element"
        @closed="closed"
        placement="end"
      >
        <p>Offcanavs Content...</p>
      </Offcanvas>
    </template>
  </ToggleButton>
  <div style="text-align: center">
    <Dropdown direction="end" alignment="end" split div>
      <template #button> Menu </template>
      <DropdownHeader>
        <h6>Application</h6>
      </DropdownHeader>
      <DropdownItem>Item 1</DropdownItem>
      <DropdownItem>Item 2</DropdownItem>
      <DropdownItem>Item 3</DropdownItem>
      <DropdownItem>Item 4</DropdownItem>
      <DropdownDivider />
      <DropdownItem>Item 5</DropdownItem>
      <DropdownItem>Item 6</DropdownItem>
    </Dropdown>
  </div>
  <div style="padding: 25px">
    <Progress
      ref="progress"
      :value="progressValue"
      height="3rem"
      color="danger"
      striped
      animated
    >
      <template #="{ progress }"> Population {{ progress }}% </template>
    </Progress>
    <ProgressStacked>
      <Progress
        ref="progress"
        :value="15"
        height="5rem"
        color="primary"
        stacked
      >
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
      <Progress
        ref="progress"
        :value="15"
        height="5rem"
        color="success"
        stacked
      >
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
      <Progress
        ref="progress"
        :value="15"
        height="5rem"
        color="warning"
        stacked
      >
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
      <Progress ref="progress" :value="20" height="5rem" color="light" stacked>
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
      <Progress ref="progress" :value="15" height="5rem" color="info" stacked>
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
      <Progress ref="progress" :value="20" height="5rem" color="dark" stacked>
        <template #="{ progress }"> Population {{ progress }}% </template>
      </Progress>
    </ProgressStacked>
  </div>
  <div>
    <ListGroup type="actions" horizontal>
      <ListGroupItem color="info">Item One</ListGroupItem>
      <ListGroupItem color="warning">Item Two</ListGroupItem>
      <ListGroupItem color="success">Item Three</ListGroupItem>
    </ListGroup>
  </div>
  <!-- <Toast position="top-start" animated>Top Start</Toast>
  <Toast position="top-center" color="primary" animated>Top Center</Toast>
  <Toast position="top-end" color="warning" animated>Top End</Toast>
  <Toast position="center-start" color="info" animated>Center Start</Toast>
  <Toast position="center" color="secondary" animated>Center</Toast>
  <Toast position="center-end" color="success" animated>Center End</Toast>
  <Toast position="bottom-start" color="light" animated title="Center Title">Bottom Start</Toast>
  <Toast position="bottom-center" color="dark" animated>Bottom Center</Toast>
  <Toast position="bottom-end" color="danger" animated>Bottom End</Toast>
  <Toast position="top-end" animated>Top End 2</Toast> -->
</template>
<style scoped lang="scss">
div {
  color: blue;
}
</style>
