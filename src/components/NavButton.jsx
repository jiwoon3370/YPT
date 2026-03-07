import React from 'react';

function NavButton({ active, icon, label, onClick }) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-20 py-1 transition-colors ${active ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>
      <div className={`${active ? 'scale-110 mb-1' : 'mb-1'} transition-transform`}>{icon}</div>
      <span className="text-[10px] font-bold">{label}</span>
    </button>
  );
}

export default NavButton;