module.exports = {
  customers: {
    standard: {
      firstName: 'Test',
      lastName: 'Test2',
      postalCode: '010101',
    },
  },
  requiredFieldCases: [
    {
      id: 'OPR-011',
      label: 'first name',
      formData: {
        lastName: 'Test2',
        postalCode: '010101',
      },
      message: 'Error: First Name is required',
    },
    {
      id: 'OPR-012',
      label: 'last name',
      formData: {
        firstName: 'Test',
        postalCode: '010101',
      },
      message: 'Error: Last Name is required',
    },
    {
      id: 'OPR-013',
      label: 'postal code',
      formData: {
        firstName: 'Test',
        lastName: 'Test2',
      },
      message: 'Error: Postal Code is required',
    },
  ],
};
