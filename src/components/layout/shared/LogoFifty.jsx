'use client'

const Logo = ({ color, height = 150 }) => {
  return (
    <div className="flex items-center min-bs-[24px] justify-center">
      <img 
        src="/images/logos/emami-fifty.jpg" 
        height={height} 
        style={{ zIndex: 999999 }} 
        alt="Emami Paper Mills" 
      />
    </div>
  );
};


export default Logo
