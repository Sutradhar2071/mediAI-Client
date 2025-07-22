// src/hooks/useDocumentTitle.js
import { useEffect } from "react";

const useDocumentTitle = (title) => {
  useEffect(() => {
    const previousTitle = document.title; // আগের টাইটেল রাখবে (optional)
    document.title = title;

    return () => {
      document.title = previousTitle; // ক্লিনআপ হিসেবে আগের টাইটেল ফিরিয়ে দিবে
    };
  }, [title]);
};

export default useDocumentTitle;
