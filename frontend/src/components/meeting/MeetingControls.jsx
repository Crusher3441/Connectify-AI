import { useState } from 'react';
import styles from '../../styles/videoComponent.module.css';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import NoPhotographyIcon from '@mui/icons-material/NoPhotography';
import BackHandIcon from '@mui/icons-material/BackHand';
import DoNotTouchIcon from '@mui/icons-material/DoNotTouch';
import CastIcon from '@mui/icons-material/Cast';
import CastConnectedIcon from '@mui/icons-material/CastConnected';
import AddReactionIcon from '@mui/icons-material/AddReaction';

const EMOJIS = ['👍', '👏', '❤️', '😂', '😮', '🎉', '🙌', '🔥'];

export default function MeetingControls({ micOn, camOn, isOwner = false ,onEndAll ,handRaised, sharing, onToggleMic, onToggleCam, onToggleHand,  onToggleShare, onReact, onLeave }) {
  const [showPicker, setShowPicker] = useState(false);

  return (
    <div className={styles.controls}>
      {showPicker && (
        <div className={styles.picker}>
          {EMOJIS.map((e) => (
            <button key={e} className={styles.pickerBtn} onClick={() => { onReact(e); setShowPicker(false); }}>
              {e}
            </button>
          ))}
        </div>
      )}

      <button className={`${styles.ctrlBtn} ${micOn?styles.active:''}`} onClick={onToggleMic}>
        {micOn ? <MicIcon/> : <MicOffIcon/>}
      </button>
      <button className={`${styles.ctrlBtn} ${camOn?styles.active:''}`} onClick={onToggleCam}>
        {camOn ? <CameraAltIcon/> : <NoPhotographyIcon/>}
      </button>
      <button className={`${styles.ctrlBtn} ${handRaised ? styles.active : ''}`} onClick={onToggleHand}>
        {handRaised ? <BackHandIcon/> : <DoNotTouchIcon/>}
      </button>
      <button className={`${styles.ctrlBtn} ${showPicker?styles.active:''}`} onClick={() => setShowPicker((s) => !s)}><AddReactionIcon/></button>
      <button className={`${styles.ctrlBtn} ${sharing ? styles.active : ''}`} onClick={onToggleShare}>
        {sharing ? <CastConnectedIcon/> : <CastIcon/>}
      </button>
      <button className={`${styles.ctrlBtn} ${styles.leaveBtn}`} onClick={onLeave}>
        Leave
      </button>
      {isOwner && (
        <button
          className={`${styles.ctrlBtn} ${styles.leaveBtn}`}
          onClick={() => {
            // Friction, not a design system: this ends the call for everyone.
            if (window.confirm('End the meeting for EVERYONE?')) onEndAll();
          }}
        >
          End for all
        </button>
      )}
    </div>
  );
}

