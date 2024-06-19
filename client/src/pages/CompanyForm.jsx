import React, { useState } from 'react';

//to be used in the future in Settings
const CompanyForm = ({ onSubmit }) => {
  const [companyName, setCompanyName] = useState('');
  const [logo, setLogo] = useState(null);
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', companyName);
    formData.append('logo', logo);
    formData.append('website', website);
    formData.append('address', address);
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
      <input type="file" onChange={(e) => setLogo(e.target.files[0])} />
      <input type="url" placeholder="Website" value={website} onChange={(e) => setWebsite(e.target.value)} />
      <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
};

export default CompanyForm;
