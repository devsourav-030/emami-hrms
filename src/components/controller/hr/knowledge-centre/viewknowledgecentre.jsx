'use client'
import { useState, useEffect } from 'react';

import axios from 'axios';

import Knowledgecentre from "@/views/hr/knowledge-centre/ViewKC";

import Loader from '@components/loder'


const KnowledgecentreViewPage = ({ knid }) => {
    const appid = knid;
    const [itemDeteils, setItemDetails] = useState([]);
    const [loading, setLoading] = useState(true)
    const [itemFiles, setitemFiles] = useState([]);
    const [categories, setcategories] = useState([]);
    const [subCategoriesList, setSubCategoriesList] = useState([]);
    const [cateGoryID, setcateGoryID] = useState(0);
    const [subCategoryID, setsubCategoryID] = useState(0);
    const [nodata, setNodata] = useState(false);

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await axios.post('/api/hr/knowledge-centre/view-details', { id: appid });

                if (response.data.success) {
                    setItemDetails(response.data.itemDetails);
                    setitemFiles(response.data.itemFiles);
                    setcateGoryID(response.data.categoryId);
                    setsubCategoryID(response.data.subCategoryId);

                    const mappedData = Array.isArray(response.data.categories)
                        ? response.data.categories.map(item => ({
                            id: item.knid,
                            label: item.title
                        }))
                        : []

                    setcategories(mappedData);

                    const mappedSubCategoryData = Array.isArray(response.data.subcategories)
                        ? response.data.subcategories.map(item => ({
                            id: item.knid,
                            label: item.title
                        }))
                        : []

                    setSubCategoriesList(mappedSubCategoryData);
                } else {
                    setNodata(true);
                }



            } catch (error) {
                console.error('Error fetching Application:', error);
            } finally {
                setLoading(false)
            }
        };

        fetchApplicants();

    }, [appid]);

    if (loading) {
        return <Loader />
    }


    return <Knowledgecentre itemDeteils={itemDeteils} itemFiles={itemFiles} categories={categories} subCategories={subCategoriesList} cateGoryID={cateGoryID} subCategoryID={subCategoryID} />
}

export default KnowledgecentreViewPage;
