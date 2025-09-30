import { useState } from 'react';
import classNames from 'classnames';
import Navigation from './Navigation';
import { AuthButtons } from './AuthButtons';

export const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="lg:hidden">
      <button
        onClick={toggleMenu}
        className="flex flex-col justify-center items-center w-8 h-8 space-y-1"
      >
        <span className={classNames(
          "burger-line block w-6 h-0.5 bg-gray-600",
          { "rotate-45 translate-y-1.5": isOpen }
        )}></span>
        <span className={classNames(
          "burger-line block w-6 h-0.5 bg-gray-600",
          { "opacity-0": isOpen }
        )}></span>
        <span className={classNames(
          "burger-line block w-6 h-0.5 bg-gray-600",
          { "-rotate-45 -translate-y-1.5": isOpen }
        )}></span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="mobile-menu-overlay fixed inset-0 bg-black bg-opacity-50"
            onClick={toggleMenu}
          ></div>

          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-800">Меню</h2>
                <button
                  onClick={toggleMenu}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 p-6">
                <div className="mb-8">
                  <Navigation isMobile={true} />
                </div>
              </div>

              <div className="p-6 border-t">
                <AuthButtons />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};