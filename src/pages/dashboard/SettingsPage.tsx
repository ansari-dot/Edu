import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Bell, Moon, Shield, Smartphone, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
export function SettingsPage() {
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-500">
          Manage your account preferences and application settings.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl">
        {/* Notifications */}
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Bell className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
              <p className="text-sm text-gray-500">
                Manage how you receive updates
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {['Email notifications for new tests', 'Daily study reminders', 'Weekly progress report', 'Marketing updates'].map((item, idx) => <div key={idx} className="flex items-center justify-between py-2">
                <span className="text-gray-700">{item}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={idx < 2} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>)}
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
              <Moon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Appearance</h3>
              <p className="text-sm text-gray-500">Customize your interface</p>
            </div>
          </div>

          <div className="flex items-center justify-between py-2">
            <span className="text-gray-700">Dark Mode</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </Card>

        {/* Privacy & Security */}
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                Privacy & Security
              </h3>
              <p className="text-sm text-gray-500">
                Manage your data and sessions
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div>
                <p className="text-gray-700 font-medium">
                  Two-Factor Authentication
                </p>
                <p className="text-xs text-gray-500">
                  Add an extra layer of security
                </p>
              </div>
              <Button variant="outline" size="sm">
                Enable
              </Button>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-gray-700 font-medium">Active Sessions</p>
                <p className="text-xs text-gray-500">
                  Manage devices logged into your account
                </p>
              </div>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-4 pt-4">
          <Button variant="danger" className="bg-red-50 text-red-600 hover:bg-red-100 border-none">
            Delete Account
          </Button>
          <Button>Save Changes</Button>
        </div>
      </div>
    </motion.div>;
}