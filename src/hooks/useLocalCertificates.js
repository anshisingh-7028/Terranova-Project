import { useEffect, useState } from "react";

export default function useLocalCertificates() {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tn_cert") || "[]");
    setCertificates(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tn_cert", JSON.stringify(certificates));
  }, [certificates]);

  function addCertificate(payload) {
    setCertificates((s) => [payload, ...s]);
  }

  return { certificates, addCertificate };
}
