// src/pages/Dashboard.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Box, Card, CardContent, Button,
  Table, TableBody, TableCell, TableHead, TableRow, Container, Grid, Avatar
} from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

// Safely parse from localStorage
const safeParse = (key, fallback = {}) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [recentFiles, setRecentFiles] = useState([]);
  const [chartCount, setChartCount] = useState(0);
  const [user, setUser] = useState({ name: '', email: '', avatar: '' });

  useEffect(() => {
    const storedFiles = safeParse('uploadedFiles', []);
    const storedCount = parseInt(localStorage.getItem('chartCount')) || 0;
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  setUser(storedUser);
    setRecentFiles(storedFiles);
    setChartCount(storedCount);
    setUser(storedUser);
  }, []);

  const handleAnalyze = (file) => {
    localStorage.setItem('analyzeFile', JSON.stringify(file));
    navigate('/UploadFile1');
  };

  const handleDelete = (fileIndex) => {
    const updatedFiles = [...recentFiles];
    updatedFiles.splice(fileIndex, 1);
    setRecentFiles(updatedFiles);
    localStorage.setItem('uploadedFiles', JSON.stringify(updatedFiles));

    const newCount = updatedFiles.length;
    setChartCount(newCount);
    localStorage.setItem('chartCount', newCount.toString());
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const chartData = {
    labels: ['A', 'B', 'C', 'D', 'E'],
    datasets: [{
      label: 'Example Data',
      data: [100, 200, 150, 80, 120],
      backgroundColor: '#00bcd4',
    }]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    }
  };

  return (
    <Box sx={{ bgcolor: '#121212', minHeight: '100vh', color: 'white' }}>
      {/* Navbar */}
      <AppBar position="static" sx={{ bgcolor: '#1e1e1e', boxShadow: 'none' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ color: '#FF6B6B' }}>📊 Excel Analytics</Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar alt="User" src={user.avatar || "/user.png"} sx={{ width: 32, height: 32 }} />
            <Box textAlign="left">
             
              <Typography fontWeight="bold">{user.name || "User"}</Typography>
              <Typography variant="body2" color="#aaa">{user.email }</Typography>
            </Box>
            <Button onClick={handleLogout} variant="outlined" color="error" size="small">
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 5 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Welcome back! {user.name }
        </Typography>
        <Typography variant="body1" color="#bbb" gutterBottom>
          Here's an overview of your Excel analytics
        </Typography>

        {/* Summary Cards */}
        <Box display="flex" gap={3} mt={3} flexWrap="wrap">
          {/* Upload Card */}
          <Card
            sx={{
              flex: 1,
              background: '#1f1f1f',
              borderLeft: '4px solid #00bcd4',
              boxShadow: 3,
              cursor: 'pointer',
            }}
            onClick={() => navigate('/UploadFile1')}
          >
            <CardContent>
              <Button
                startIcon={<UploadFileIcon />}
                variant="text"
                sx={{ color: '#00bcd4', fontWeight: 'bold' }}
              >
                Upload Excel File
              </Button>
              <Typography variant="body2" color="#ccc">
                Import new data for analysis
              </Typography>
            </CardContent>
          </Card>

          {/* Charts Created */}
          <Card
            sx={{
              flex: 1,
              background: '#1f1f1f',
              borderLeft: '4px solid #4caf50',
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h5" color="#ffffff">{chartCount}</Typography>
              <Typography color="#ddd">Charts Created</Typography>
            </CardContent>
          </Card>

          {/* Files Uploaded */}
          <Card
            sx={{
              flex: 1,
              background: '#1f1f1f',
              borderLeft: '4px solid #9c27b0',
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h5" color="#ffffff">{recentFiles.length}</Typography>
              <Typography color="#ddd">Files Uploaded</Typography>
            </CardContent>
          </Card>
        </Box>

        {/* Charts */}
        <Typography variant="h6" mt={6} mb={2} display="flex" alignItems="center" color="#fff">
          <img src="https://img.icons8.com/color/24/combo-chart.png" alt="chart-icon" style={{ marginRight: 8 }} />
          Recent Charts
        </Typography>
        <Grid container spacing={2}>
          {recentFiles.slice(0, 4).map((file, i) => (
            <Grid item xs={12} sm={6} md={6} key={i}>
              <Card sx={{ p: 2, backgroundColor: '#1f1f1f', boxShadow: 4 }}>
                <Typography fontSize={14} color="#bbb" gutterBottom>
                  {file.name}
                </Typography>
                <Bar data={chartData} options={chartOptions} />
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* File Upload History Table */}
        <Typography variant="h6" mt={6} mb={2} color="#fff">📁 Recent Files</Typography>
        <Table sx={{ backgroundColor: '#1f1f1f', borderRadius: 2 }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: '#aaa' }}>File Name</TableCell>
              <TableCell sx={{ color: '#aaa' }}>Date Uploaded</TableCell>
              <TableCell sx={{ color: '#aaa' }}>Size</TableCell>
              <TableCell sx={{ color: '#aaa' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recentFiles.map((file, idx) => (
              <TableRow key={idx} sx={{ '&:hover': { backgroundColor: '#2a2a2a' } }}>
                <TableCell sx={{ color: '#eee' }}>{file.name}</TableCell>
                <TableCell sx={{ color: '#eee' }}>{file.uploadDate || file.date}</TableCell>
                <TableCell sx={{ color: '#eee' }}>{file.size}</TableCell>
                <TableCell>
                  <Button color="primary" size="small" onClick={() => handleAnalyze(file)}>Analyze</Button>
                  <Button color="error" size="small" onClick={() => handleDelete(idx)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Container>

      {/* Footer */}
      <Box sx={{ mt: 8, py: 3, textAlign: 'center', color: '#888', fontSize: '14px' }}>
        © 2025 Excel Visualizer | Built with MERN Stack
      </Box>
    </Box>
  );
};

export default Dashboard;
