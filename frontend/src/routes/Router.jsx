import { Route, Routes } from 'react-router-dom'
import LandingPage from '../pages/LandingPage'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import PostPet from '../pages/PostPet'
import MyListing from '../components/MyListing'
import BrowsePets from '../pages/BrowsePets'
import ForgotPassword from '../pages/ForgotPassword'
import MyAccount from '../pages/MyAccount'
import LoginWithOTP from '../pages/LoginWithOTP'
import MessageOwner from '../pages/MessageOwner'
import ProtectedRoute from './ProtectedRoute'

const Router = ({setUserName}) => {
  return (
    <>
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
      <Route path="/browsepets" element={ <BrowsePets/>}/>
      <Route path="/login" element={<Login  setUserName={setUserName}/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/postpet" element={<PostPet/>}/>
      {/* <Route path="/mylisting/" element={<MyListing />} /> */}
      <Route path="/forgot-password" element={<ForgotPassword/>}/>
      <Route path="/myaccount" element={<MyAccount/>}/>
      <Route path="/otplogin" element={<LoginWithOTP/>}/>
      <Route path="/message" element={
        <ProtectedRoute>
          <MessageOwner/>
        </ProtectedRoute>
      }>
      </Route>
    </Routes>
    </>
  )
}

export default Router
