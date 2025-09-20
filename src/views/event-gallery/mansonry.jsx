import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Masonry from '@mui/lab/Masonry';
import { styled } from '@mui/material/styles';
import Modal from '@mui/material/Modal';
import { Divider, Typography } from '@mui/material';

const Label = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(0.5),
    textAlign: 'center',
    color: theme.palette.text.secondary,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    ...theme.applyStyles('dark', {
        backgroundColor: '#1A2027',
    }),
}));

const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    maxWidth: '90%',
    maxHeight: '90%',
    //: 'background.paper',
    boxShadow: 24,
    p: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
};

export default function ImageMasonry({ eventimages }) {
    const [open, setOpen] = React.useState(false);
    const [selectedImage, setSelectedImage] = React.useState(null);

    const handleOpen = (img) => {
        setSelectedImage(img);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedImage(null);
    };

    function getImage(egid, image_title) {
        if (image_title === null || image_title === undefined || image_title === '') {
            return '/images/pages/event-gallary.png';
        } else {
            return `/uploads/event-gallery/${egid}/${image_title}`
        }
    }

    return (
        <Paper className='p-10 m-2 rounded-lg'>
            <Typography className='text-center font-semibold text-2xl text-primary mb-4'>{eventimages[0].event_title}</Typography>
            <Divider className='mt-4 mb-8 border-collapse border-is-gray-500 border-1' />
            <Box sx={{ minHeight: 829 }}>
                <Masonry columns={5} spacing={2}>
                    {eventimages.map((item, index) => (
                        <div key={index} className="group relative">
                           
                            <div
                                className="bg-black hover:opacity-100 flex items-center justify-center transition-opacity duration-300 rounded-lg z-0"
                                onClick={() => handleOpen(getImage( item.egid,item.image_title))}
                                style={{ cursor: 'pointer' }}
                            >
                                <img
                                    srcSet={`${getImage( item.egid,item.image_title)}?w=162&auto=format&dpr=2 2x`}
                                    src={`${getImage( item.egid,item.image_title)}?w=162&auto=format`}
                                    alt={item.egid}
                                    loading="lazy"
                                    className="rounded-b-md block w-full transition-transform duration-300 hover:scale-110 hover:z-50 rounded-lg"
                                />
                            </div>
                        </div>
                    ))}
                </Masonry>

                <Modal open={open} onClose={handleClose}>
                    <Box
                        sx={{
                            ...modalStyle,
                            bgcolor: 'background.paper', // Ensure background color
                        }}
                        onClick={handleClose}
                    >
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                const currentIndex = eventimages.findIndex(
                                    (item) => getImage( item.egid,item.image_title) === selectedImage
                                );
                                const prevIndex = (currentIndex - 1 + eventimages.length) % eventimages.length;
                                setSelectedImage(getImage(eventimages[prevIndex].egid, eventimages[prevIndex].image_title));
                            }}
                            style={{
                                position: 'absolute',
                                left: 10,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(0, 0, 0, 0.5)',
                                color: 'white',
                                border: 'none',
                                padding: '10px',
                                cursor: 'pointer',
                                borderRadius: '50%',
                            }}
                        >
                            &#8592;
                        </button>

                        <img
                            src={selectedImage}
                            alt="Selected"
                            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }}
                            className="transition-transform duration-300 shadow-lg shadow-blue-500/50"
                            onClick={(e) => e.stopPropagation()}
                            loading="lazy"
                        />

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                const currentIndex = eventimages.findIndex(
                                    (item) => getImage( item.egid,item.image_title) === selectedImage
                                );
                                const nextIndex = (currentIndex + 1) % eventimages.length;
                                setSelectedImage(getImage(eventimages[nextIndex].egid,eventimages[nextIndex].image_title));
                            }}
                            style={{
                                position: 'absolute',
                                right: 10,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'rgba(0, 0, 0, 0.5)',
                                color: 'white',
                                border: 'none',
                                padding: '10px',
                                cursor: 'pointer',
                                borderRadius: '50%',
                            }}
                        >
                            &#8594;
                        </button>
                    </Box>
                </Modal>

            </Box>
        </Paper>
    );
}


