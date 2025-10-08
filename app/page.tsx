'use client'; // Client component for form state

import { useState } from 'react';

interface FormData {
  businessName: string;
  email: string;
  phone: string;
  fax: string;
  country: string;
  city: string;
  state: string;
  postcode: string;
  profileImage: string;
}

export default function SettingsPage() {
  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    email: '',
    phone: '',
    fax: '',
    country: '',
    city: '',
    state: '',
    postcode: '',
    profileImage: '/profile.jpg',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData((prev) => ({
            ...prev,
            profileImage: event.target?.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Settings saved:', formData);
    alert('Settings saved!');
  };

  return (
    <div className="p-6 ml-64">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">General Information</h2>
        <div className="flex items-center mb-4">
          <img
            src={formData.profileImage}
            alt="Profile"
            className="w-24 h-24 rounded-full mr-4 object-cover"
          />
          <div>
            <input
                title="Business Name"
                placeholder="Enter business name"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mb-2"
            />
            <button className="bg-red-500 text-white px-4 py-2 rounded">
              Delete
            </button>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Business Name</label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter business name"
                title="Business Name"
              />
            </div>
            <div>
              <label className="block mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter email address"
                title="Email Address"
              />
            </div>
            <div>
              <label className="block mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter phone number"
                title="Phone Number"
              />
            </div>
            <div>
              <label className="block mb-1">Fax</label>
              <input
                type="text"
                name="fax"
                value={formData.fax}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter fax number"
                title="Fax"
              />
            </div>
            <div>
              <label className="block mb-1">Country</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter country"
                title="Country"
              />
            </div>
            <div>
              <label className="block mb-1">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter city"
                title="City"
              />
            </div>
            <div>
              <label className="block mb-1">State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter state"
                title="State"
              />
            </div>
            <div>
              <label className="block mb-1">Postcode</label>
              <input
                type="text"
                name="postcode"
                value={formData.postcode}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter postcode"
                title="Postcode"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button type="button" className="bg-gray-300 px-4 py-2 rounded mr-2">
              Cancel
            </button>
            <button
              type="submit"
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}