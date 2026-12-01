import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import * as firebaseApp from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';
import * as firebaseFirestore from 'firebase/firestore';

window.BKOPMobileFirebase = { ...firebaseApp, ...firebaseAuth, ...firebaseFirestore };

if (Capacitor.isNativePlatform()) {
  window.BKOPOpenExternal = url => Browser.open({ url });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const link = event.target.closest('a[target="_blank"]');
    if (link && ['https:', 'http:'].includes(link.protocol)) {
      event.preventDefault();
      window.BKOPOpenExternal(link.href).catch(() => {
        window.alert('Could not open the link.');
      });
    }
  });
}

import('../firebase-sync.js');
