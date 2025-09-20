'use client'
import { useState, useEffect } from 'react';

import axios from 'axios'

import dayjs from 'dayjs'

import Loader from '@components/loder';

import WallOfFame from "@/views/wall-of-fame/index";

const WallOfFamePage = () => {
  //const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const rows = [
    {
      id: '1',
      title: 'Safest Persons Of The Months',
    },
    {
      id: '2',
      title: 'Annual Awards',
    }
  ]


  return (
    <WallOfFame events={rows} />

  )
}

export default WallOfFamePage;
