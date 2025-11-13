import './NotFound.css';

import StatusSection from '../Sections/StatusSection';

function NotFound() {
  return (
    <div className="not-found">
      <StatusSection title='Oups' subTitle='You got Error 404' hrefTo='/' hrefText='Go to Home Page' />
    </div>
  );
}

export default NotFound;
