import { useModal } from "../../../../configs/ModalContext";
import UploadModal from "./UploadModal";

const ModalLookup = {
    UploadModal: UploadModal
};

const ModalManager = () => {
    const { modal, closeModal } = useModal();

    if (!modal) return null;
    const Modal = ModalLookup[modal.name];

    return <Modal onClose={closeModal} {...modal.props} />;
};

export default ModalManager;
