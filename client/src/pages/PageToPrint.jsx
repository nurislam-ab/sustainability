// import React, { useEffect, useState } from 'react';
// import HelpPage from './HelpPage';
// import GeneratePdfButton from '../components/GeneratePdfButton';

// const PageToPrint = () => {
//     return (
//         // <div>
//         //     <HelpPage />
//         // </div>
//         <div>
//             <h1>Page to Print</h1>
//             <p>This is the page you want to print</p>
//             <GeneratePdfButton />
//         </div>
        
//     );

// }


// export default PageToPrint;

//   const [userData, setUserData] = useState(null);

//   useEffect(() => {
//     // Fetch data from an API
//     fetch('/api/user')
//       .then(response => response.json())
//       .then(data => setUserData(data));
//   }, []);

//   if (!userData) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <h1>User Information</h1>
//       <p>Name: {userData.name}</p>
//       <p>Email: {userData.email}</p>
//       {/* More user data */}
//     </div>
//   );
// };

