import './SuccessPage.css';

import StatusSection from '../Sections/StatusSection';

function SuccessPage() {
  return (
    <div className="success-page">
          <StatusSection title='Thank You' subTitle='You will get more information on email' hrefTo='/' hrefText='Go to Home Page' />
    </div>
  );
}

export default SuccessPage;
