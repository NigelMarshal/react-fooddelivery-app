import React from 'react';

const Header = ({ hasOrder, total }) => {
    const resetSelections = () => {
        if (hasOrder && !window.confirm('Clear the whole order?')) return;
        window.localStorage.clear();
        window.location.reload();
    }

    return (
        <header className="container mx-auto pt-6" data-testid="header">
            <div className="flex justify-left max-w-screen-sm mx-auto px-10">
                <button type="button" className="p-2 -m-2 cursor-pointer" aria-label="Clear the order" title="Clear the order" onClick={resetSelections}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
                {hasOrder && <p className="ml-auto font-medium text-black">Total: AED {total}</p>}
            </div>
        </header>

    );
}

export default Header;