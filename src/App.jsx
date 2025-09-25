import './App.css';
import Navbar from './Navbar/navbar';
import Banner from './Banner/banner';
import Ticket from './All-Ticket/ticket';
import { Suspense } from 'react';
import Footer from './Footer/footer';
import React, { useState } from 'react';
import { ToastContainer } from 'react-toastify';

const ticketPromise = fetch('./ticket.json').then((res) => res.json());

function App() {
  const [addTask, setAddTask] = useState([]);

  const [addResolve, setAddResolve] = useState([]);

  return (
    <>
      <Navbar></Navbar>
      <Banner addTask={addTask} addResolve={addResolve}></Banner>

      <Suspense
        fallback={
          <span className="loading loading-dots loading-lg ml-[300px] mt-[100px]"></span>
        }
      >
        <Ticket
          ticketPromise={ticketPromise}
          addTask={addTask}
          setAddTask={setAddTask}
          addResolve={addResolve}
          setAddResolve={setAddResolve}
        />
      </Suspense>

      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
