import { Dialog, Button, Stack, Typography } from "@mui/material";

const UploadModal = ({ onClose, title, uploadFile }) => {
    return (
        <Dialog open fullWidth onClose={onClose}>
            <Stack p={3}>
                <Typography>Upload {title}</Typography>
                <Button onClick={uploadFile} variant="contained">
                    Upload
                </Button>
            </Stack>
        </Dialog>
    );
};

export default UploadModal;
