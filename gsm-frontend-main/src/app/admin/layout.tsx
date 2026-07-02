'use client';
import { ReactNode, useState } from 'react';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild,
} from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { DynamicWidget } from '@dynamic-labs/sdk-react-core';
import { Button } from '@/components/common';
import { useAdmin } from '@/hooks/useAdmin';

export default function MainLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAdmin } = useAdmin();

  // useEffect(() => {
  //   if (!isAdmin) {
  //     toast.error("You are not authorized to access this page");
  //     handleLogOut();
  //   }
  // }, [isAdmin]);

  return (
    <div>
      <Dialog
        open={sidebarOpen}
        onClose={setSidebarOpen}
        className="relative z-50 lg:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
        />

        <div className="fixed inset-0 flex">
          <DialogPanel
            transition
            className="relative mr-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-[closed]:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute left-full top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="-m-2.5 p-2.5"
                >
                  <span className="sr-only">Close sidebar</span>
                  <XMarkIcon
                    aria-hidden="true"
                    className="h-6 w-6 text-white"
                  />
                </button>
              </div>
            </TransitionChild>
            <Sidebar />
          </DialogPanel>
        </div>
      </Dialog>
      <Header setSidebarOpen={setSidebarOpen} />

      <>
        {!isAdmin ? (
          <div className="flex h-[750px] flex-col items-center justify-center">
            <h3 className="heading mb-3 sm:text-3xl">ADMIN ACCESS</h3>
            <div className="block">
              <DynamicWidget
                variant="modal"
                innerButtonComponent={
                  <Button className="AtConnect">Connect Wallet</Button>
                }
                buttonClassName="!bg-[#C9FA49] !text-[#333333] font-bold rounded-full"
              />
            </div>
          </div>
        ) : (
          <>
            <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-[264px] lg:flex-col">
              <Sidebar />
            </div>
            <div className="lg:pl-[264px]">
              <main className="py-10">
                <div className="px-4 sm:px-6 lg:px-8">{children}</div>
              </main>
            </div>
          </>
        )}
      </>
    </div>
  );
}
