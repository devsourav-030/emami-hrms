'use client'
import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';
import { decode } from '@configs/encryption'

import NoticeBoard from "@/views/notice-board/categoryDetails";
import NoticeBoardIndex from "@/views/notice-board/index";

const NoticeBoardPage = () => {
    const searchParams = useSearchParams();
    const encryptedAppId = searchParams.get('category');
    const category = decode(encryptedAppId)
    const [rows, setRows] = useState([]);
    const [categoryName, setcategoryName] = useState('');
    const [loading, setLoading] = useState(false);
    const [issubcat, setissubcat] = useState(false);

    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('tokenData'))
        const branchId = token.userBusinessUnitId
        //console.log('branchId', token);
        const user = token.username
        const session = localStorage.getItem("successmsg");

        const fetchCategoryDetails = async () => {
            try {
                setLoading(true);
                const response = await axios.post('/api/hr/notice-board/categories/check-subcat-count', { id: category })

                if (response.data[0].counter > 0) {

                    setissubcat(true)
                    fetchSubcategories(category);
                } else {
                    setissubcat(false)
                    fetchPostOnCategory(category)
                }
            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        // get-single-category-data
        const fetchPostOnCategory = async (catID) => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/notice-board/get-public-data', { categoryID: catID , branchId :branchId })


                const mappedData = Array.isArray(response.data.itemData)
                    ? response.data.itemData.map(item => ({
                        id: item.nid,
                        name: `${item.prefix} ${item.firstname} ${item.lastname}`,
                        title: item.title,
                        post_description: item.post_description,
                        category: item.category,
                        created_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                        files: item.files,
                    }))
                    : []

                setRows(mappedData)
                setcategoryName(response.data.categoryData[0].title)

            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        const fetchSubcategories = async (subcat) => {
            try {
                setLoading(true);

                const response = await axios.post('/api/hr/notice-board/categories/get-child-category', { id: subcat })

                const mappedData = Array.isArray(response.data)
                    ? response.data.map(item => ({
                        id: item.nid,
                        title: item.title,
                        category_image: item.category_image,
                        created_on: dayjs(item.created_time).format('DD/MM/YYYY'),
                    }))
                    : []

                setRows(mappedData)


            } catch (error) {
                console.error('Error fetching openings:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchCategoryDetails()
    }, [category])

    if (loading) {
        return <Loader />
    }

    if (issubcat === true) {
        return (

            <NoticeBoardIndex knoledgeItems={rows} />
        )
    } else {
        return (
            <NoticeBoard knoledgeItems={rows} categoryName={categoryName} />

        )
    }


}

export default NoticeBoardPage;
