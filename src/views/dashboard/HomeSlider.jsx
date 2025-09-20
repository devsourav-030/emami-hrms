'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

import { Typography, Box } from '@mui/material'
import axios from 'axios'
import dayjs from 'dayjs'

import Loader from '@components/loder'

import CardDashboard from '@components/card/CardDashboard'

const DashboardAnalytics = () => {
  // Initial card data src/app/api/hr/notice-board/dashboard-notice/route.js
  const [cardData, setcardData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;

    (async () => {
      try {
        setLoading(true);
        const response = await axios.post('/api/hr/notice-board/dashboard-notice', { today: dayjs().format('YYYY-MM-DD') });

        const mappedData = Array.isArray(response.data)
          ? response.data.map(item => ({
            text: item.title,
          }))
          : []

        setcardData(mappedData);

      } catch (error) {
        console.error('Error fetching Application:', error);
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  // const cardData = [
  //     { text: 'Happy 50th Years Anniversery' },
  //     { text: 'New Events Coming Soon' },
  //     { text: 'Happy Birthday to our CEO' },

  //     // { text: 'Notice / Announcement'},
  //     // { text: 'PMS'}
  // ]

  // State that holds the currently rendered cards
  const [cards, setCards] = useState([...cardData])
  const scrollRef = useRef(null)

  // Function to append cardData to the cards state
  const appendCards = useCallback(() => {
    setCards(prevCards => [...prevCards, ...cardData])
  }, [cardData])

  useEffect(() => {
    const scrollContainer = scrollRef.current

    if (!scrollContainer) return

    let scrollAmount = scrollContainer.scrollLeft
    const scrollStep = 2      // pixels per step
    const scrollInterval = 50 // milliseconds per step

    const intervalId = setInterval(() => {
      scrollAmount += scrollStep
      scrollContainer.scrollLeft = scrollAmount

      // When the scroll is near the end of the container, append more cards
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth - 50) {
        appendCards()
      }
    }, scrollInterval)

    return () => clearInterval(intervalId)
  }, [appendCards])

  if (loading) {
    return <Loader />
  }

  return (
    <Box className='bg-slate-100 py-0 pr-3 flex items-center'>
      <Typography className='pl-2 p-1 font-semibold mr-3 text-primary'>New</Typography>
      <div ref={scrollRef}
        className="flex overflow-x-auto gap-2 p-1 scroll-smooth whitespace-nowrap no-scrollbar bg-primary"
      >
        {cards.map((card, index) => (
          <div key={index} className="flex">
            <Typography className='font-semibold text-sm text-white'>{card.text} ||</Typography>
          </div>
        ))}
      </div>
    </Box>
  )
}

export default DashboardAnalytics
