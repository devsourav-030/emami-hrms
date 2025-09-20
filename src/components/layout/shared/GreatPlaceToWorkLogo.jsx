'use client'

const Logo = ({ color, height = 120 }) => {
  return (
    <div className="flex items-center min-bs-[24px] justify-center ml-2">
      <img 
        src="/images/logos/gptwl.png" 
        height={height} 
        style={{ zIndex: 999999 }} 
        alt="Emami Paper Mills" 
      />
    </div>
  );
};


export default Logo
