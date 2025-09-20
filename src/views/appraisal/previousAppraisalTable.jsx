'use client'
import * as React from 'react'

import Link from 'next/link'

import PropTypes from 'prop-types'
import { alpha } from '@mui/material/styles'

import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import { visuallyHidden } from '@mui/utils'
import { Button, TableContainer } from '@mui/material'



// Function to handle sorting
function descendingComparator(a, b, orderBy) {
    if (b[orderBy] < a[orderBy]) {
        return -1
    }

    if (b[orderBy] > a[orderBy]) {
        return 1
    }


    return 0
}

function getComparator(order, orderBy) {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy)
        : (a, b) => -descendingComparator(a, b, orderBy)
}


const headCells = [
    { id: 'financial_year', numeric: false, disablePadding: false, label: 'Financial Year' },
    { id: 'ratings', numeric: false, disablePadding: false, label: 'Ratings' },
    { id: 'action', numeric: false, disablePadding: false, label: 'Action' }

];

function User(props) {
    const { order, orderBy, onRequestSort } = props

    const createSortHandler = property => event => {
        onRequestSort(event, property)
    }

    return (
        <TableHead>
            <TableRow className='bg-gradient-to-r from-primary to-purple-800'>
                {headCells.map(headCell => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.numeric ? 'right' : 'left'}
                        padding={headCell.disablePadding ? 'none' : 'normal'}
                        sortDirection={orderBy === headCell.id ? order : false}
                        className={`font-semibold text-base text-white`}
                        style={{
                            color: 'white', // Common style
                            textAlign:
                                headCell.id === 'financial_year'
                                    ? 'left'
                                    : headCell.id === 'ratings'
                                        ? 'center'
                                        : headCell.id === 'action' ? 'right'
                                            : 'left'
                        }}
                    >
                        <TableSortLabel
                            active={orderBy === headCell.id}
                            direction={orderBy === headCell.id ? order : 'asc'}
                            onClick={createSortHandler(headCell.id)}
                            className='text-white'
                        >
                            {headCell.label}
                            {orderBy === headCell.id ? (
                                <Box component='span' sx={visuallyHidden} className='text-white'>
                                    {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                                </Box>
                            ) : null}
                        </TableSortLabel>
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    )
}

User.propTypes = {
    numSelected: PropTypes.number.isRequired,
    onRequestSort: PropTypes.func.isRequired,
    onSelectAllClick: PropTypes.func.isRequired,
    order: PropTypes.oneOf(['asc', 'desc']).isRequired,
    orderBy: PropTypes.string.isRequired,
    rowCount: PropTypes.number.isRequired
}

// function EnhancedTableToolbar(props) {
//     const { numSelected, searchQuery, setSearchQuery, tableHeader } = props;

//     return (
//         <Box
//             sx={[
//                 {
//                     minWidth: 350, maxWidth: 600,
//                     pl: { sm: 2 },
//                     pr: { xs: 1, sm: 1 },
//                     bgcolor: '#f6f6f6'
//                 },
//                 numSelected > 0 && {
//                     bgcolor: theme => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity)
//                 }
//             ]}
//         >
//             {numSelected > 0 ? (
//                 <Typography color='inherit' variant='subtitle1' component='div'>
//                     {numSelected} selected
//                 </Typography>
//             ) : (
//                 <>
//                     <Box className='bg-white pb-5'>
//                         <Box
//                             sx={{ width: '100%' }}
//                             className='bg-white md:inline-flex sm:block xs:block justify-between align-middle mt-5 mx-4 '
//                         >
//                             <Typography
//                                 variant='h5'
//                                 id='utabTitle'
//                                 component='div'
//                                 className=' flex align-middle mb-0 pt-2 font-semibold '
//                             >
//                                {tableHeader}
//                             </Typography>
//                             <div className='flex justify-end mr-4'>


//                                 {/* <Link href="/appraisal/add">
//                                     <Button variant='contained'>
//                                         <i className="ri-article-line me-2" /> Current Apprisal Form
//                                     </Button>
//                                 </Link> */}
//                                 {/* <TextField
//                                     label='Search'
//                                     variant='outlined'
//                                     size='small'
//                                     value={searchQuery}
//                                     onChange={e => setSearchQuery(e.target.value)}
//                                     sx={{ minWidth: '20%', background: '#ffffff', borderRadius: 2 }}
//                                     className='mr-4 ml-4 z-0'
//                                 /> */}
//                             </div>
//                         </Box>
//                     </Box>

//                     {/* Search Field */}
//                 </>
//             )}
//         </Box>
//     );
// }

// EnhancedTableToolbar.propTypes = {
//     numSelected: PropTypes.number.isRequired,
//     searchQuery: PropTypes.string.isRequired,
//     setSearchQuery: PropTypes.func.isRequired,
//     tableHeader: PropTypes.string.isRequired // Added tableHeader as a required prop
// };

const ApprisalTable = ({ rows, tableHeader }) => {


    const [order, setOrder] = React.useState('asc');
    const [orderBy, setOrderBy] = React.useState('financial_year');
    const [selected, setSelected] = React.useState([]);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [searchQuery, setSearchQuery] = React.useState('');

    const handleRequestSort = (event, property) => {
        const isAsc = orderBy === property && order === 'asc';

        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const filteredRows = rows.filter(row => {
        const searchValue = searchQuery.toLowerCase();


        return (
            row.financial_year?.toString().toLowerCase().includes(searchValue) ||
            row.ratings?.toString().toLowerCase().includes(searchValue)
        );
    });

    const visibleRows = React.useMemo(
        () =>
            [...filteredRows].sort(getComparator(order, orderBy)).slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [order, orderBy, page, rowsPerPage, filteredRows]
    );

    return (
        <Box sx={{ width: '100%' }}>
            <Paper sx={{ width: '100%', mb: 2, overflow: 'hidden' }}>
                {/* <EnhancedTableToolbar
                    numSelected={selected.length}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    tableHeader={tableHeader}
                /> */}
                <TableContainer>
                    <Table aria-labelledby='tableTitle'>
                        <User
                            numSelected={selected.length}
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                            rowCount={rows.length}
                        />
                        <TableBody>
                            {visibleRows.length > 0 ? (
                                visibleRows.map((row, index) => (
                                    <TableRow hover key={row.id}>
                                        <TableCell>{row.year}</TableCell>
                                        <TableCell align='center'>{row.ratings}</TableCell>
                                        <TableCell align='right'><Button startIcon={<i className='ri-download-cloud-2-line' />}>Download</Button></TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow hover>
                                    <TableCell colSpan={2} align="center">
                                        <Typography className='text-center p-3 font-medium'>No Previous Data Found</Typography>

                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>

                    </Table>
                </TableContainer>
                {visibleRows.length > 0 ? (
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component='div'
                        count={filteredRows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />) : null}
            </Paper>
        </Box>
    );
}

export default ApprisalTable
