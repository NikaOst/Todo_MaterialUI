import './App.css';
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  Button,
  Container,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  ListItemButton,
  ListItemIcon,
} from '@mui/material';

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [curTask, setcurTask] = useState('');
  const [checked, setChecked] = useState([0]);

  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  const handelDelete = (id) => {
    setTasksList(tasksList.filter((task, indx) => indx !== id));
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: 'inherit',
            }}>
            To-Do List
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth={false} disableGutters>
        <Box
          component="section"
          sx={{
            p: 2,
            mx: 0,
          }}>
          <Paper
            sx={{
              p: 2,
              mx: 0,
            }}
            elevation={3}>
            <h1 style={{ marginBottom: '5px' }}>Add a New Task</h1>
            <div style={{ display: 'flex', gap: '10px' }}>
              <TextField
                fullWidth={true}
                id="outlined-basic"
                variant="outlined"
                placeholder="Enter a task"
                value={curTask}
                onChange={(event) => {
                  setcurTask(event.target.value);
                }}
              />
              <Button
                fullWidth={false}
                variant="contained"
                onClick={() => {
                  if (curTask) {
                    setTasksList((prev) => [...prev, curTask]);
                    setcurTask('');
                  }
                }}>
                ADD
              </Button>
            </div>
            <List sx={{ bgcolor: 'background.paper' }}>
              {tasksList.map((task, indx) => {
                const labelId = `checkbox-list-label-${task}`;
                return (
                  <div style={{ display: 'flex' }}>
                    <ListItem key={task} disablePadding>
                      <ListItemButton role={undefined} onClick={handleToggle(task)} dense>
                        <ListItemIcon>
                          <Checkbox
                            edge="start"
                            checked={checked.includes(task)}
                            onClick={() => {}}
                          />
                        </ListItemIcon>
                        <ListItemText
                          id={labelId}
                          primary={task}
                          sx={{ textDecoration: checked.includes(task) ? 'line-through' : 'none' }}
                        />
                      </ListItemButton>
                    </ListItem>
                    <Button
                      variant="text"
                      style={{ color: 'gray' }}
                      onClick={() => {
                        handelDelete(indx);
                      }}>
                      Удалить
                    </Button>
                  </div>
                );
              })}
            </List>
          </Paper>
        </Box>
      </Container>
    </div>
  );
}

export default App;
