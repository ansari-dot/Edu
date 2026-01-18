import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { User, Mail, Phone, MapPin, Camera } from 'lucide-react';
import { motion } from 'framer-motion';
export function ProfilePage() {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5
  }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h1>
        <p className="text-gray-500">
          Manage your personal information and preferences.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <Card className="lg:col-span-1 p-6 text-center h-fit">
          <div className="relative w-32 h-32 mx-auto mb-4">
            <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center text-4xl font-bold text-primary overflow-hidden">
              JD
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-gray-50 transition-colors">
              <Camera className="h-4 w-4 text-gray-600" />
            </button>
          </div>
          <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
          <p className="text-gray-500 mb-6">MDCAT Aspirant</p>

          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Mail className="h-4 w-4 text-gray-400" />
              <span>john.doe@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Phone className="h-4 w-4 text-gray-400" />
              <span>+92 300 1234567</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span>Lahore, Pakistan</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Plan</span>
              <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-1 rounded-full">
                PREMIUM
              </span>
            </div>
            <div className="text-xs text-gray-500 text-left">
              Valid until Oct 2024
            </div>
          </div>
        </Card>

        {/* Edit Form */}
        <Card className="lg:col-span-2 p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">
            Personal Information
          </h3>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="First Name" defaultValue="John" />
              <Input label="Last Name" defaultValue="Doe" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Input label="Email Address" type="email" defaultValue="john.doe@example.com" />
              <Input label="Phone Number" defaultValue="+92 300 1234567" />
            </div>
            <Input label="Address" defaultValue="123 Education City, Lahore" />

            <div className="pt-4 flex justify-end gap-4">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              Change Password
            </h3>
            <form className="space-y-6">
              <Input label="Current Password" type="password" />
              <div className="grid md:grid-cols-2 gap-6">
                <Input label="New Password" type="password" />
                <Input label="Confirm New Password" type="password" />
              </div>
              <div className="pt-4 flex justify-end">
                <Button variant="secondary">Update Password</Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </motion.div>;
}