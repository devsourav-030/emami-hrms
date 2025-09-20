// components/ApprovalLevelsDialog.jsx
import React, { useState, useEffect } from 'react';

import axios from 'axios';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, CircularProgress } from '@mui/material';

const ApprovalLevelsDialog = ({ open, onClose, moduleID }) => {
    const [loading, setLoading] = useState(true);
    const [content, setContent] = useState(null);

    // URL to fetch approval levels for a given module
    const url = `http://localhost:3000/settings/module/approval-levels?moduleID=${moduleID}`;

    console.log('UUU' + url);

    // Fetch content when the dialog opens
    useEffect(() => {
        const fetchApprovalLevels = async () => {
            try {
                const response = await axios.get(url);

                console.log(response.data);

                setContent(response.data); // Set the HTML content received
            } catch (error) {
                setContent("Error loading content.");
            } finally {
                setLoading(false);
            }
        };

        if (moduleID) {
            fetchApprovalLevels();
        }
    }, [moduleID]);

    return (
        <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
            <DialogTitle>Approval Levels</DialogTitle>
            <DialogContent>
                {loading ? (
                    <CircularProgress />
                ) : (
                    <div
                        dangerouslySetInnerHTML={{
                            __html: content, // Render the HTML content
                        }}
                    />
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ApprovalLevelsDialog;
