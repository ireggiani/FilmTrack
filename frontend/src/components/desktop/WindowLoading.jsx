import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import '../../styles/desktop/_window-loading.scss';

// How long a window may take before the "Opening…" panel shows.
// Avoid showing it for very short waits, which would be visually jarring.
const SHOW_AFTER_MS = 250;

/**
 * Shown while a window's code loads (the Suspense fallback in App.jsx). It is
 * there from the first moment, invisible, so the busy cursor appears at once,
 * the way a desktop OS shows it while a program starts; the panel itself
 * appears only if the wait is long enough to notice.
 */
function WindowLoading({ title, icon }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`window-loading${visible ? ' window-loading--visible' : ''}`}
      role="status"
    >
      {visible && (
        <>
          <img className="window-loading__icon" src={icon} alt="" />
          <div className="window-loading__body">
            <span className="window-loading__text">Opening {title}…</span>
            <div className="window-loading__bar">
              <div className="window-loading__glow" />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

WindowLoading.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
};

export default WindowLoading;
