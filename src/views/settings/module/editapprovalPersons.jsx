import { useState, useEffect } from 'react';

import { useRouter } from 'next/navigation';

import {
    Tab,
    Tabs,
    Typography,
    Grid,
    Button,
    TextField,
    FormLabel,
    Box,
    Autocomplete,
    Select,
    MenuItem,
    Divider,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from '@mui/material';
import axios from 'axios';

import Loader from '@/components/loder';
import SettingTab from '@/components/tab/settingTab';
import DialogModal from '@/components/dialog/dialog';

const AddApprovalForm = ({ moduleID, approverNumbersData, EmpTypes, ModuleData, SparshCatData }) => {
    const router = useRouter();

    const employeeTypeOptions = [
        { id: '0', label: 'Select One' },
        ...EmpTypes.map((emp) => ({
            id: emp.employee_type,
            label: emp.employee_type_name,
        })),
    ];

    const [selectedEmployeeType, setSelectedEmployeeType] = useState('');
    const [employeeOptions, setEmployeeOptions] = useState([]);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [formErrorMessage, setFormErrorMessage] = useState('');
    const [formSuccessMessage, setFormSuccessMessage] = useState('');
    const [selectedTab, setSelectedTab] = useState({});
    const [expanded, setExpanded] = useState(false);
    const [allFormData, setAllFormData] = useState({});

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    useEffect(() => {
        const defaultTabs = {};

        approverNumbersData.forEach((level) => {
            if (level.approval_levels > 0 && selectedTab[level.aid] === undefined) {
                defaultTabs[level.aid] = 0;
            }
        });

        if (Object.keys(defaultTabs).length > 0) {
            setSelectedTab((prev) => ({ ...prev, ...defaultTabs }));
        }
    }, [approverNumbersData]);

    useEffect(() => {
        setEmployeeOptions([]);
    }, []);

    useEffect(() => {
        if (selectedEmployeeType) {
            setEmployeeOptions([]);
        } else {
            setEmployeeOptions([]);
        }
    }, [selectedEmployeeType]);

    const handleTabChange = (businessUnitId) => (event, newValue) => {
        setSelectedTab((prev) => ({
            ...prev,
            [businessUnitId]: newValue,
        }));
    };

    const handleEmployeeTypeChange = (e) => {
        setSelectedEmployeeType(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const consolidatedData = [];

        for (const [businessUnitId, tabsData] of Object.entries(allFormData)) {
            for (const [tabKey, data] of Object.entries(tabsData)) {
                consolidatedData.push({
                    business_unit_id: Number(businessUnitId),
                    module_levels: data.module_levels || Number(tabKey),
                    sap_employee_ids: data.sap_employee_ids || [],
                    label_text: data.label_text,
                    button_text: data.button_text,
                    employee_type: Number(data.employee_type),
                    module_id: moduleID,
                    ...(data.access_tab_value ? { access_tab_value: data.access_tab_value } : {}),
                    sparsh: Number(data.employee_type) === 5 ? (data.sparsh || []) : []
                });


            }
        }

        ;

        setFormErrorMessage('');
        setFormSuccessMessage('');
        setLoading(true);

        try {
            const response = await axios.post('/api/settings/module/save-approval-persons', { formData: consolidatedData, moduleID });



            if (response.status === 200) {
                setFormSuccessMessage(response.data.message);
                window.location.reload();
            } else {
                setFormErrorMessage(response.data.error || "Something went wrong");
            }
        } catch (error) {
            setFormErrorMessage('Unable to save data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    if (!approverNumbersData || approverNumbersData.length <= 0) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6" color="error" align="center">
                    No approver selected
                </Typography>
            </Box>
        );
    }

    return (
        <Grid container sx={{ maxWidth: '990px', minWidth: '685px' }} className="p-4">
            <Grid item xs={12}>
                <Box>
                    <Divider>
                        {ModuleData && ModuleData.length > 0 && ModuleData[0].module_name && (
                            <Typography variant="h5" sx={{ mb: 2 }}>
                                Approval Persons For {ModuleData[0].module_name}
                            </Typography>
                        )}
                    </Divider>
                    <Typography sx={{ color: 'red', textAlign: 'center', mt: 3, fontWeight: 600 }}>
                        {formErrorMessage}
                    </Typography>
                    <Typography sx={{ color: 'green', textAlign: 'center', mt: 3, fontWeight: 600 }}>
                        {formSuccessMessage}
                    </Typography>
                </Box>
                <Box className='flex justify-between'>
                    {approverNumbersData.map((level) => {
                        const initialTabData = {};

                        if (level.approvalAccess && level.approvalAccess.length > 0) {
                            level.approvalAccess.forEach((access) => {
                                const tabKey = String(access.module_levels);

                                if (Number(access.employee_type) === 5) {
                                    // For Sparsh type, map the sparsh array using "scatid"
                                    initialTabData[tabKey] = {
                                        ...access,
                                        sparsh:
                                            access.sparsh && access.sparsh.length > 0
                                                ? access.sparsh.map((s) => ({
                                                    scatid: s.scatid,         // preserve category id from API
                                                    id: s.emp_sap_id,          // use emp_sap_id as the id
                                                    label: `Employee ${s.emp_sap_id}`, // create a display label
                                                }))
                                                : [],

                                        // For Sparsh type, the normal employee field is empty
                                        employee: [],
                                    };
                                } else {
                                    initialTabData[tabKey] = {
                                        ...access,
                                        employee:
                                            access.emp_sap_id && access.emp_sap_id.length > 0
                                                ? access.emp_sap_id.map((id) => ({ id, label: `Employee ${id}` }))
                                                : [],
                                    };
                                }
                            });
                        }

                        return (
                            <DialogModal
                                triggerLabel={level.bunit_name}
                                modalTitle=" "
                                saveButonText=" "
                                iconclass={<i className="ri-add-circle-line" />}
                            >
                                <Box>
                                    {level.approval_levels > 0 ? (
                                        <form onSubmit={handleSubmit}>
                                            <Divider>
                                                {ModuleData && ModuleData.length > 0 && ModuleData[0].module_name && (
                                                    <Typography variant="h5" sx={{ mb: 2 }}>
                                                        {ModuleData[0].module_name} OF {level.bunit_name}
                                                    </Typography>
                                                )}
                                            </Divider>
                                            <SettingTab
                                                tabList={level.approval_levels}
                                                moduleId={moduleID}
                                                businessUnitId={level.business_unit_id}
                                                SparshCatData={SparshCatData}
                                                employeeTypeOptions={employeeTypeOptions}
                                                initialData={initialTabData}
                                                onApprovalDataChange={(data) => {
                                                    setAllFormData((prev) => ({
                                                        ...prev,
                                                        [level.business_unit_id]: data,
                                                    }));
                                                }}
                                            />
                                            <Box className="flex justify-end mt-0">
                                                <Button type="submit" variant="contained" sx={{ backgroundColor: '#1568B6', mt: 2 }}>
                                                    Save
                                                </Button>
                                            </Box>
                                        </form>
                                    ) : (
                                        "No Approval Persons Found"
                                    )}
                                </Box>
                            </DialogModal>
                        );
                    })}
                </Box>
            </Grid>
        </Grid>
    );
};

export default AddApprovalForm;
