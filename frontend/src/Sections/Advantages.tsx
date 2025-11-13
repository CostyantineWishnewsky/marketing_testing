
import AdvantagesProps from '../Props/AdvantagesProps';
import './Advantages.css';

function Advantages(props:AdvantagesProps) {
  return (
    <div className="advantages">
      <div className="advantages-item">
        <p className="advantages-title">
          {props.first.title}
        </p>
        <div className="advantages-text">
          {props.first.text}
        </div>
      </div>
      <div className="advantages-item">
        <p className="advantages-title">
          {props.second.title}
        </p>
        <div className="advantages-text">
          {props.second.text}
        </div>
      </div>
      <div className="advantages-item">
        <p className="advantages-title">
          {props.third.title}
        </p>
        <div className="advantages-text">
          {props.third.text}
        </div>
      </div>
    </div>
  );
}

export default Advantages;
