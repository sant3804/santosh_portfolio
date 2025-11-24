const CRTScreenEffect = () => {
  return (
    <>
      {/* Scanline effect */}
      <div className="pointer-events-none fixed inset-0 z-50 scanline opacity-20" />
      
      {/* CRT flicker */}
      <div className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-b from-transparent via-terminal-green/5 to-transparent crt-flicker" />
      
      {/* Vignette effect */}
      <div className="pointer-events-none fixed inset-0 z-50" style={{
        boxShadow: 'inset 0 0 100px rgba(0,0,0,0.8)',
      }} />
    </>
  );
};

export default CRTScreenEffect;
