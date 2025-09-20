'use client'
import { useState, useEffect } from 'react'

// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import axios from 'axios'

import OilTable from '@views/settings/general/oilPricing'

import Loader from '@components/loder'



const OilPricingPage = () => {
  const [loading, setLoading] = useState(true)
  const [oilData, setOilData] = useState([])



  useEffect(() => {
    const fetchVehicleTypeList = async () => {
      try {
        const response = await axios.post('/api/settings/general/oil-pricing');

        const mappedData = response.data.map((vehicletype) => ({
          id: vehicletype.jour_type_id,
          vehicle_type: vehicletype.journy_type_name,
          unit_price: vehicletype.ta_per_km,
        }))

        setOilData(mappedData)
      } catch (error) {
        console.error('Error fetching oil pricing:', error)
        alert('Failed to fetch data. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchVehicleTypeList()
  }, [])

  if (loading) {
    return <Loader />
  }

  return (

    <OilTable priceList={oilData} />

  )
}

export default OilPricingPage
