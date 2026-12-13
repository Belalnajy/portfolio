'use client';
import { useTilt } from '../../lib/use-tilt';

/**
 * A stage of its own for one frame (DeviceFrame's `tilt`): the frame inside
 * turns towards the pointer while it is over this box, or with the phone's
 * own tilt. Kept in its own file so DeviceFrame stays free of hooks and can
 * still be rendered on the server.
 */
const FrameTilt = ({ className = '', children }) => {
  const ref = useTilt();
  return (
    <div ref={ref} className={`stage-3d df-stage ${className}`}>
      {children}
    </div>
  );
};

export default FrameTilt;
