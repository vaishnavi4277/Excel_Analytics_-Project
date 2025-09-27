import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import axios from 'axios';


const UploadForm = ({ onUpload }) => {
  const [file, setFile] = useState(null);
  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('excel', file);
    const res = await axios.post('/api/files/upload', formData, {
      headers: { Authorization: localStorage.getItem('token') }
    });
    onUpload(res.data.file.data);
  };
  return (
    <Form>
      <Form.Group controlId="formFile">
        <Form.Label>Select Excel File</Form.Label>
        <Form.Control type="file" onChange={(e) => setFile(e.target.files[0])} />
      </Form.Group>
      <Button onClick={handleUpload}>Upload</Button>
    </Form>
  );
};
export default UploadForm;