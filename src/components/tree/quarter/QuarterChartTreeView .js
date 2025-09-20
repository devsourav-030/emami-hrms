import * as React from 'react';
import clsx from 'clsx';
import { styled, useTheme, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import {
    TreeItem2Content,
    TreeItem2IconContainer,
    TreeItem2Root,
    TreeItem2GroupTransition,
} from '@mui/x-tree-view/TreeItem2';
import { useTreeItem2 } from '@mui/x-tree-view/useTreeItem2';
import { TreeItem2Provider } from '@mui/x-tree-view/TreeItem2Provider';
import { TreeItem2Icon } from '@mui/x-tree-view/TreeItem2Icon';
import { AddBoxRoundedIcon, Collapse, IndeterminateCheckBoxRoundedIcon, SupervisorAccountIcon } from '@mui/material';



const CustomTreeItemRoot = styled(TreeItem2Root)(({ theme }) => ({
    color: theme.palette.text.secondary,
    paddingLeft: 40,  // move child to the left
    //borderLeft: '2px dashed #000000', // Remove left border for the first root item
    borderCollapse: 'Collapse'
}));



const CustomTreeItemContent = styled(TreeItem2Content)(({ theme }) => ({
    width: "500px",
    marginBottom: theme.spacing(0),
    color: theme.palette.text.primary,
    borderRadius: theme.spacing(0),
    borderLeft: '2px dashed #000000',
    paddingLeft: "15px",
    paddingRight: theme.spacing(0),
    fontWeight: theme.typography.fontWeightMedium,
    '&.expanded': {
        fontWeight: theme.typography.fontWeightRegular,        
    },
    '&:hover': {
         backgroundColor: theme.palette.action.hover,

    },
    '&.focused, &.selected, &.selected.focused': {
         backgroundColor: `var(--tree-view-bg-color, ${theme.palette.action.selected})`,
        color: '#000000',
        fontWeight: theme.typography.fontWeightSemibold
    },
}));

const CustomTreeItemIconContainer = styled(TreeItem2IconContainer)(({ theme }) => ({
    marginRight: theme.spacing(0),
   
}));

const CustomTreeItemGroupTransition = styled(TreeItem2GroupTransition)(
    ({ theme }) => ({
        marginLeft: 0,
        
        [`& .content`]: {
            paddingLeft: theme.spacing(2),
           
        },
    }),
);

const CustomTreeItem = React.forwardRef(function CustomTreeItem(props, ref) {
    const theme = useTheme();
    const {
        id,
        itemId,
        label,
        labelIcon: LabelIcon,
        labelInfo,
        labelDetails,
        labelAllotmentDetails,
        color,
        bgColor,
        colorForDarkMode,
        bgColorForDarkMode,
        children,
        image,
        ...other
    } = props;

    const {
        getRootProps,
        getContentProps,
        getIconContainerProps,
        getLabelProps,
        getGroupTransitionProps,
        status,
    } = useTreeItem2({ id, itemId, children, label, rootRef: ref });

    const style = {
        '--tree-view-color': theme.palette.mode !== 'dark' ? color : colorForDarkMode,
        '--tree-view-bg-color': theme.palette.mode !== 'dark' ? bgColor : bgColorForDarkMode,
    };

    return (
        <TreeItem2Provider itemId={itemId}>
            <CustomTreeItemRoot {...getRootProps({ ...other, style })} >
                <CustomTreeItemContent
                    {...getContentProps({
                        className: clsx('content', {
                            expanded: status.expanded,
                            selected: status.selected,
                            focused: status.focused,
                        }),
                    })}
                >
                    <CustomTreeItemIconContainer {...getIconContainerProps()}>
                        <TreeItem2Icon status={status} />
                    </CustomTreeItemIconContainer>
                    <Box sx={{ width:'100%', display: 'flex', flexGrow: 1, alignItems: 'center' }} className='p-2 mt-0'>
                        {/* Render the image if available */}
                        {image && (
                            <Box component="img" src={image} alt={label} sx={{ width: 45, height: 45, borderRadius: '50%', marginRight: 1, }} />
                        )}
                        <Box component={LabelIcon} color="inherit" sx={{ mr: 1 }} />
                        <Box className='flex flex-col justify-start align-middle '>
                            <Typography {...getLabelProps({ variant: 'body2', sx: { display: 'flex', fontWeight: 600, flexGrow: 1, color:'#1568b6' }})} className='text-base font-semibold' />
                            <Typography sx={{ fontSize: "14px" }}  variant="caption" color="inherit"  className='font-semibold ' >
                                {labelInfo}
                            </Typography>
                            <Typography sx={{ fontSize: "14px" }}  variant="caption" color="inherit"  className='font-semibold ' >
                                {labelAllotmentDetails}
                            </Typography>
                            <Typography variant="caption" color="inherit" className='font-semibold '>
                                {labelDetails}
                            </Typography>
                        </Box>
                       
                    </Box>
                </CustomTreeItemContent>
                {children && <CustomTreeItemGroupTransition {...getGroupTransitionProps()} />}
            </CustomTreeItemRoot>
        </TreeItem2Provider>
    );
});

function EndIcon() {
    return <div style={{ width: 24 }} />;
}

export default function QuarterChartTreeView ({ quartDetails, defaultExpandedItems }) {
    const renderTreeItems = (items) => {
        return items.map((item) => (
            <CustomTreeItem
                key={item.key}
                itemId={item.key}
                label={item.block}
                labelIcon={SupervisorAccountIcon}  // You can choose an appropriate icon here
                labelInfo={item.floor}
                labelDetails={item.roomnumber}
                labelAllotmentDetails={item.allotment}
                image={item.image}
                color="#1a73e8"
                bgColor="#e8f0fe"
                colorForDarkMode="#B8E7FB"
                bgColorForDarkMode={alpha('#00b4ff', 0.2)}
               
            >
                {item.child && renderTreeItems(item.child)}
            </CustomTreeItem>
        ));
    };
    const CustomExpandIcon = () => <i className='ri-add-box-fill' />;
    const CustomCollapseIcon = () => <i className='ri-checkbox-indeterminate-fill' />;
    const CustomEndIcon = () => <i className='"ri-arrow-left-up-box-fill' />;
    return (
        <SimpleTreeView
            aria-label="organization-chart"
            defaultExpandedItems={defaultExpandedItems}  // Adjust the defaultExpandedItems if needed
            slots={{
                expandIcon: CustomExpandIcon,
                collapseIcon: CustomCollapseIcon,
                endIcon: CustomEndIcon,
            }}
            sx={{ flexGrow: 1, maxWidth: 400 }}
        >
            {renderTreeItems(quartDetails)}
        </SimpleTreeView>
    );
}
