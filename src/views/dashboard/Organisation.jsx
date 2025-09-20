// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Link from 'next/link'

const KnowledgeCenterGrid = () => {
  return (
    <Link href={`/organisation-chart`}>
    <Card className='transition-transform transform hover:scale-110 hover:bg-slate-50'>
      <CardContent>            
        <img
          src='/images/pages/organisation.png'
          alt='trophy image'
          height={155}
          className='bottom-6 m-auto block'
        />
         <div>
          <Typography variant='h4' className='text-center mt-3 font-semibold text-slate-600'>Organisation Chart</Typography>
        </div>  
      </CardContent>
    </Card>
    </Link>
  )
}

export default KnowledgeCenterGrid
