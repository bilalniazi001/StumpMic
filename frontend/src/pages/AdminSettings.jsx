import React from 'react';
import { Settings, Shield, Bell, Database, Save } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminSettings = () => {
    return (
        <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div>
                <h1 className="text-3xl font-black text-primary">System Settings</h1>
                <p className="text-gray-500 font-bold italic tracking-tight">Configure core engine parameters and security protocols.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* General Settings */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-3 text-primary mb-2">
                        <Settings size={24} />
                        <h2 className="text-xl font-black italic">General Configuration</h2>
                    </div>
                    
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Platform Name</label>
                            <input type="text" defaultValue="StumpMic Global" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-primary font-bold" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Data Refresh Interval (ms)</label>
                            <input type="number" defaultValue="15000" className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 px-4 outline-none focus:border-primary font-bold" />
                        </div>
                    </div>
                </div>

                {/* Security Settings */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                    <div className="flex items-center gap-3 text-secondary mb-2">
                        <Shield size={24} />
                        <h2 className="text-xl font-black italic">Security Protocols</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <div>
                                <p className="font-bold text-gray-800">Two-Factor Auth</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Required for Admin Access</p>
                            </div>
                            <div className="w-12 h-6 bg-secondary rounded-full relative">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <div>
                                <p className="font-bold text-gray-800">Session Encryption</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">AES-256 Protocol</p>
                            </div>
                            <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Infrastructure */}
                <div className="bg-primary rounded-[2.5rem] p-8 text-white md:col-span-2 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <Database className="text-secondary" size={24} />
                            <h2 className="text-2xl font-black italic">Infrastructure Sync</h2>
                        </div>
                        <p className="text-blue-200 font-medium max-w-md">
                            Connected to global CDN and decentralized score scrapers. System health is optimal.
                        </p>
                    </div>
                    <button className="relative z-10 bg-secondary text-primary font-black px-10 py-4 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-black/20 flex items-center gap-3">
                        <Save size={20} />
                        SAVE ALL PARAMETERS
                    </button>
                    {/* Decoration */}
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-800 rounded-full opacity-20 blur-3xl"></div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
