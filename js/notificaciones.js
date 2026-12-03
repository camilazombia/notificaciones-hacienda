const records = [{"categoria": "tributarias", "tipo": "Aviso", "documento": "1020304050", "vigencia": "2025", "fechaPublicacion": "2026-03-12", "fechaDespublicacion": null, "acto": "Resolución Liquidación Oficial de Revisión No. DDI-018492", "impuesto": "Impuesto Predial Unificado", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDEwCj4+CnN0cmVhbQpHYXJXNT9WZU5tJ1pKdSonX2AyNktYVWImbGpdQFAmcVU3ZTpWO3FaQFA2P2Zcb2lDTF03SEZpZSJkTVAtZyxdIjAqZ1ZNbipbN1tHYFhWLWlrUGA9LE9mWGJKbT8zZyotSmdtKmRASS4rcE9URiw5ZD9kRXNBcSduXj9YVC5AbFRRKjVPT2dKaGlWPTUpOTxzLlg4aFkoP1BoXiQwOko8M1JPcVFsJ2grJShnTWxrXT5xK0I8VG1EaSYjKVRcOSF0X0BXTTVCJHApTVNtSyJbIS9AOVhVXio4KUFqPzVCUVwiQ3NyVmBbP2w1P19rLldZVyxRRVw1dFwqOCZxPE8haDlRNFlgTTtUR0oySDFbXCQ4WjBHK2FCVUdLOiZMVFg4KEAtcnBBSy9yYiVEbjY+JCNMYD10Tz8/ISs9WVRNb0VHbkZSW1hWTyQiM1MmRURkJFptVVtqUmkzdS1sQG0uaWBFOiFuPkE/cW03JmpvJUFMSGtYKCJEaG4+ZD0qXDomT0pdJz9gYjQ3OHIpYVxtXiZabC9UZT9+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MjQgMDAwMDAgbiAKMDAwMDAwMDU5MiAwMDAwMCBuIAowMDAwMDAwODg0IDAwMDAwIG4gCjAwMDAwMDA5NDMgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8Nzg0YTQzNDBiM2VkYzA4YTU3YTNkMzIzMTc0ZGZmNWQ+PDc4NGE0MzQwYjNlZGMwOGE1N2EzZDMyMzE3NGRmZjVkPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSA5Cj4+CnN0YXJ0eHJlZgoxNDQzCiUlRU9GCg=="}, {"categoria": "tributarias", "tipo": "Aviso", "documento": "1020304050", "vigencia": "2024", "fechaPublicacion": "2025-11-04", "fechaDespublicacion": null, "acto": "Emplazamiento para Declarar No. DDI-009310", "impuesto": "Impuesto de Industria y Comercio (ICA)", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDE1Cj4+CnN0cmVhbQpHYXJWSjsrbmVcKGp0NUVwYDtONS9QNF5Bb2toLE4kUixcKjpPVyYpQXMxT2csdSJYQGxWNENkLk0+OzFePD4/bzZAbm8jYSdIJVBwRGhgcCdJWCc0IytEVitpKG49TU1cMFNlMl4/JUBZbzBJcyZoL0QhTlc8dUBiKVBnMEM3dTJSJC9LUThQWChxQkdTQkNuYUdYbEhgW2xbSkpEXjoiUE1RSjYwYVNqQGoiRW5cbWE2cSw8XVtUZlM+SFJHbENDb2JSaXFbbklBRiJYLl5uJElkMkhZZmw2YFBbRG01UUdFMnVgZD0mOmtOXD5Ob0JeVClgcFFhUD08U2BmVl86cjVhcyZzQUU3b3I/a1pHXGRTQ1lbazB0PjAsITdkQmAtRGZmS2lLUUZcLCg/QSpPRDllMz5CIy0rV0dwWE87cUhNZ2NHInNkPk1dKFlGUjZuKVsockYlaS5eYi1gQ0JlUitKZXVkQW8sQlc1OWRpPGMwcGpvUjlhXFAiKl4tWDdlSXArTTFKdGFaMyQvKjpecjpoQzpIaWRGY1NjZn4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgOQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDEwMiAwMDAwMCBuIAowMDAwMDAwMjA5IDAwMDAwIG4gCjAwMDAwMDAzMjEgMDAwMDAgbiAKMDAwMDAwMDUyNCAwMDAwMCBuIAowMDAwMDAwNTkyIDAwMDAwIG4gCjAwMDAwMDA4ODQgMDAwMDAgbiAKMDAwMDAwMDk0MyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzxhOGVhOThjZDE0MTkyMTEyMWExYjQ2NDg1ZGU5M2JmNz48YThlYTk4Y2QxNDE5MjExMjFhMWI0NjQ4NWRlOTNiZjc+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDYgMCBSCi9Sb290IDUgMCBSCi9TaXplIDkKPj4Kc3RhcnR4cmVmCjE0NDgKJSVFT0YK"}, {"categoria": "tributarias", "tipo": "Edicto", "documento": "AAA0012ABCD", "vigencia": "2025", "fechaPublicacion": "2026-04-06", "fechaDespublicacion": "2026-04-20", "acto": "Resolución Recurso de Reconsideración / Reposición No. 2026EE04512", "impuesto": "Impuesto Predial Unificado", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDEyCj4+CnN0cmVhbQpHYXJWSmJBUDM/JkE3MFZwNmJPYiIrSSc5YnQyLnQ7SDYuN20zcmhRVXRXbG9iTVtpIVoubW9aJCMnUlxCUClGUyFYWFZsPFJxLmMlYWRFQ2IoLSs4LUFyJCUsRiFSNmkhYTlXaTJbJE5FO0NsQyZtMjpCbi9DRi5DUmMyMVUmXyRga3RWc2MrbjZDXlowO2pLZDwvQ0Apck1PalwsWVpmR0oyOmBLRlglNFZeIS9HcilxM0RIZE5ucDFfbTVgaz9JU1FsRDVTU08jQlZHT18lMjxcKDRjRWMiSnVsPDVSbD5HYC9JUC4laEUsR2JGLnAuWzVDVm4hI15PY1ZzYF1NUDs1SFo9Ok4jTmpNbDhkc1xoZzBaKThbYlNtSCIrKFRTPGRxUnVeOD5IdVRXJVZhWjxLa3U0YS1ebGk9W1xFJGtbYnVNWCdQPVRgUTAtJSZLMVlDQyxHbHNLWkVmdWkxUVhDXSdCaDk+J0AkU3JQNjktQ15aTUdgc2tIPENva1A/cW9MSmVeOVkkaThQN1tGW0REMjM3NGs6ZX4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgOQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDEwMiAwMDAwMCBuIAowMDAwMDAwMjA5IDAwMDAwIG4gCjAwMDAwMDAzMjEgMDAwMDAgbiAKMDAwMDAwMDUyNCAwMDAwMCBuIAowMDAwMDAwNTkyIDAwMDAwIG4gCjAwMDAwMDA4ODQgMDAwMDAgbiAKMDAwMDAwMDk0MyAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzw0OTY5NmU4YjE5ODc2ZjM5MzdiMzhhMjI5NDg3ZWI3ZD48NDk2OTZlOGIxOTg3NmYzOTM3YjM4YTIyOTQ4N2ViN2Q+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDYgMCBSCi9Sb290IDUgMCBSCi9TaXplIDkKPj4Kc3RhcnR4cmVmCjE0NDUKJSVFT0YK"}, {"categoria": "tributarias", "tipo": "Facturación - Edicto emplazatorio", "documento": "AAA0012ABCD", "vigencia": "2026", "fechaPublicacion": "2026-02-16", "fechaDespublicacion": null, "acto": "Edicto Emplazatorio Facturación Oficial No. DDI-2026-00314", "impuesto": "Impuesto Predial Unificado", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDE3Cj4+CnN0cmVhbQpHYXJXNV8vQCtEJjRHdTdgPyZfPl5paTZzXEhOJGE7RlFgNXA7RnAwVkhUNTpPbFEpXFlIT0xrVW5Ha24mKikzUVI1RzAtJisrNzshTlw5KVtNMStsSUtoaipjQE5hR0w2IkJkIURQViczRyFoPFk4L2pEYEtDNSlAKFxEL0VDKjs0OmFpOXM7aStDQzRAVm88SzsndXVXXztwYHF1WmZkKy5yPFdwaUspQDd1Vm5SWExsTWs4bTo+MDRbc0VCK05NSylGSjkycGNecG5SK2xMRykiV1hVYGBhUlx1YHA2TVouS3NfW2U5Vj82cjxyQDAuO1hdW1htTyMkP3JOXz8jIXVfZi9ZJygqUi1iNlcqTS8lLC46Y1JOI1xEXChTYkhWOXBvMitjO0lHLyg2UFE7bFdoInE1V2spMmlWXTtjZmNrZ3VaU1NLc1ElUUAkU3JEMVdDUykqbCRXaT5IYXAnKm8qUF5ZImdBT0tDaCVVMFNWXkhEUE1FViQqZ3I/PlFyU3JkYyxWTkJ1UThLXmU3TTxPbGAwPmNvWE09LkVMfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA5CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTI0IDAwMDAwIG4gCjAwMDAwMDA1OTIgMDAwMDAgbiAKMDAwMDAwMDg4NCAwMDAwMCBuIAowMDAwMDAwOTQzIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPGRkZDMwMGI0YTI4NjM1YmRkYTYxZTE5NzZjNjk0YTZkPjxkZGQzMDBiNGEyODYzNWJkZGE2MWUxOTc2YzY5NGE2ZD5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gNiAwIFIKL1Jvb3QgNSAwIFIKL1NpemUgOQo+PgpzdGFydHhyZWYKMTQ1MAolJUVPRgo="}, {"categoria": "tributarias", "tipo": "Facturación - Resolución Facturación", "documento": "BGT456", "vigencia": "2026", "fechaPublicacion": "2026-03-25", "fechaDespublicacion": null, "acto": "Resolución de Facturación Oficial No. DDI-2026-01108", "impuesto": "Impuesto sobre Vehículos Automotores", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDIwCj4+CnN0cmVhbQpHYXJWSmQ4JVA0J1JmLXBjNkpiWGxjJy5xJUBBUSM2KSJmYV1UZlI0YWdOZz1rUCpfKypLSEw2MnNJbF5rTTEsTiZAYipdYiJILDIxImQsIiZHLUFkKkRcdG5uTls9MiplR1hoXikyVyxTR1o0JSFHNzVpWyk/cGMuVXVXIyxzczpdMmxBdV9gb1NwSVU8NF8/LDBJSm5HRyNjIXFnV2tNXGBbWmMrZyM1R1hWZUtocGEzS2RRS19sbmBzZUBtPF9MVUM6XTk/cjckVFBKX2RuTTg8YFdAK0c+Yz4kXzJMb05bNi09LDYqZFhcaCxvT0RqMG1Aa1o2UiFoVVBlNC5oSltVVlwlL0g9NEM7Qms9P1kpSFM5LERMcShAJTsuRGQ0P19DZDhpQz9wUF5BX2RXJSdvWTFmSlYzYWVtV19ZWUs0U09tbCd1RXFcc047I1dmQiEvIk9YIzhTZEE/UTleTk5ybT8pOiJhZGpkJTkzTSctUj9hQ15SRCpBT2xWL29gY0RrdTtuJ2kxV1tOMFlIOypbWitzNzwtKkhpWlEsWUFzfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA5CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTI0IDAwMDAwIG4gCjAwMDAwMDA1OTIgMDAwMDAgbiAKMDAwMDAwMDg4NCAwMDAwMCBuIAowMDAwMDAwOTQzIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDJhM2Y4YmE5YWFkMjNkMTNkYmRjNTgyZWZlNzVmYjcwPjwyYTNmOGJhOWFhZDIzZDEzZGJkYzU4MmVmZTc1ZmI3MD5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gNiAwIFIKL1Jvb3QgNSAwIFIKL1NpemUgOQo+PgpzdGFydHhyZWYKMTQ1MwolJUVPRgo="}, {"categoria": "tributarias", "tipo": "Notificación Remates Tributarios", "documento": "52345678", "vigencia": "2026", "fechaPublicacion": "2026-05-14", "fechaDespublicacion": null, "acto": "Aviso de Remate Tributario No. DDI-2026-00845", "impuesto": "Impuesto Predial Unificado", "clase": "Tributaria", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDAxCj4+CnN0cmVhbQpHYXJWSjYjT09uJkE3VWw0amxxZm0pL3BGVVNMblAuWU0hNy1TRURBLlxqcUJAYC8oWVJqcnVoWkYjRFdtKitmS0pdJ2JjWCklZC0zNllcNyYuOD1ALGImRF1ocidvYCwjM15NJlJTO3RKPE89SFFHQG05ISxsOFgyVkwzY1YlUVRKWy0nZllVbF0+YGssQWdyVCEycEVvKVNba3I6KGpMW0tub0skJk9dLGVXSWo0cl1vLzEnQVlpYDlMLFNZbF1gJypPRkhqZFclLm1xUmE1RW8pLyNJU0hgUVxKKClAOzlTTjw6U0plSiJtcFR0IjFTcG49RHFpNllUQlNRZSVxaTRDKXFNbmhdVU03YT1xNGQmIldHYDMnLiJFWCQrKD8nPVokIm9CZSROYnBjTTRKQy42a2JLTmZxcVNIJD9hNV9WXHBqWWg+UlJNNzNCI2cpOk4+NV5Mak5INWZePThyJkI0Vl82aFVGXSRfQ2MhO14xKTpVMDFUZSYtZGkmIiNnN0UwM3QjLDw4b3FQPCp+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MjQgMDAwMDAgbiAKMDAwMDAwMDU5MiAwMDAwMCBuIAowMDAwMDAwODg0IDAwMDAwIG4gCjAwMDAwMDA5NDMgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8NzE0N2UzZTc2MThlMTMzYzY5NjM0MzE1Nzc0ZjgxMjE+PDcxNDdlM2U3NjE4ZTEzM2M2OTYzNDMxNTc3NGY4MTIxPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSA5Cj4+CnN0YXJ0eHJlZgoxNDM0CiUlRU9GCg=="}, {"categoria": "cobro", "tipo": "Aviso", "documento": "BGT456", "vigencia": "2025", "fechaPublicacion": "2026-05-18", "fechaDespublicacion": null, "acto": "Mandamiento de Pago No. OGC-2026-88412", "impuesto": "Impuesto sobre Vehículos Automotores", "clase": "De cobro", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggNDA0Cj4+CnN0cmVhbQpHYXJXNWFfbyE9KGtoQCdNRS5RIU9yMWpNbkxbRCc3ZDpWYy4mVTtVLTdQJ28vOypRbCJoMWVsV14+XSFyNi4pLiJHJ2RRZ0kyRk0oaFNnM0tTI2FcVTFqYyhOIUQ5K0Y6KzFRcUkzJiVTVT1ZWyFUbzo/WE1mQGMucTxpTidMc2NRXCMyUCEwJTtVTF9URkQiLmEsRU1HQDRMVnFnWCJRZUdGPlo4NE8qJ0xwWXBXbW51IWpvJl5lLzB1bGEkZ0YxNVFEdUpgVlpIPjFmMW1xazJCV0o4OEhkbTpHRSRJL1QsX1M/PUs/aTdLTD8yLXQ2LzFNLFpLYVBfY2BsLS8tcjBWcUs9WFZSYlI/PiRuR3B0JU9MOTRjXTxaPU5ZbzpYMCxTJ0NfQiw1P1glQDQtSFY5QEldZSkvc1xsNyltLUIwZVkkam9dWkw6JlNfaTxKL24wbCViU0EwbVIqKmIqVSNKXSInTEpnX0VjIUhKRnBoQzxuUWU/KEt0bF06TzhjLFldTE1KLEJYQ1QrY1hBVUF+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDkKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MjQgMDAwMDAgbiAKMDAwMDAwMDU5MiAwMDAwMCBuIAowMDAwMDAwODg0IDAwMDAwIG4gCjAwMDAwMDA5NDMgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8YjU3MmQ3Y2UxMzkxMWVlZWY1MjcwMTI5YzkyZjA1ZWQ+PGI1NzJkN2NlMTM5MTFlZWVmNTI3MDEyOWM5MmYwNWVkPl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA2IDAgUgovUm9vdCA1IDAgUgovU2l6ZSA5Cj4+CnN0YXJ0eHJlZgoxNDM3CiUlRU9GCg=="}, {"categoria": "cobro", "tipo": "Edicto", "documento": "800123456", "vigencia": "2024", "fechaPublicacion": "2026-02-09", "fechaDespublicacion": "2026-02-23", "acto": "Resolución que Resuelve Excepciones No. SCB-00419", "impuesto": "Cobro Coactivo No Tributario", "clase": "De cobro", "pdf": "data:application/pdf;base64,JVBERi0xLjMKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoYW5vbnltb3VzKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjAyMTI0MjAzLTA1JzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKENvbnN0YW5jaWEgZGUgcHVibGljYWNpXDM2M24gZGUgZWplbXBsbykgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMzk5Cj4+CnN0cmVhbQpHYXJXNTkyRUdaJjs5Tk4nbHRvc1snb1I+UDhkNVM1WE1FRCg4a0pEQjheIkBFQ2NVV1Q4c1gsaT9fLUQobGRbST8jcV8icGI2Z3NYPGNwZSoqYmBNXzhCQ11IJm1yVCUoWkciIzxlSzM7PEsjNSZdNWYkTzxwY2xYXWhWUEQlcSJXaCZRaXRQckFMXiVdV2ovJzohXUswLUYmUFFpSCw3YjxCUVBfP1hRPjopKFU5bVJUOnQ8M20rMDg3P0A9ZiwxRUM1NU5pT1c2LGtLLCRuWzM9RCsyKF5KTkNcOmJBTUcnPTluWlVGczUvYD9tT3ROVCs1PVByJEljSSM5NFs+UWVJTEohbG5QMVxJZkcmNTdhJWFCImFFazxsUXNqSlVHT1MxUGQ1QTdIKz9tcihcRnA7YDpuWVtsJXRnYUEsVDI3PCoxUU8qVCNZNUpEdUgiajtYLz8yNDtHYmluK2g8LDxdRk9WZl0na2JER2VecjxqPG4tdFwxW01FdCdrOENfXkFTTmdEZzNDb18+fj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA5CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTI0IDAwMDAwIG4gCjAwMDAwMDA1OTIgMDAwMDAgbiAKMDAwMDAwMDg4NCAwMDAwMCBuIAowMDAwMDAwOTQzIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDJiYjBhZDFiMzVlZDIzMzZmMmVlYjgwZGQ4NmY4MmZmPjwyYmIwYWQxYjM1ZWQyMzM2ZjJlZWI4MGRkODZmODJmZj5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gNiAwIFIKL1Jvb3QgNSAwIFIKL1NpemUgOQo+PgpzdGFydHhyZWYKMTQzMgolJUVPRgo="}];
const types = ["Aviso", "Edicto", "Facturación - Edicto emplazatorio", "Facturación - Resolución Facturación", "Notificación Remates Tributarios"];
const $ = id => document.getElementById(id);
const form = $('filters');
const category = form.querySelectorAll('input[name=category]');
const getCategory = () => form.querySelector('input[name=category]:checked').value;
function selectCategory(value) {
  for (const option of category) option.checked = option.value === value;
}
const type = $('type');
const identifier = $('identifier');
let rangeStart = '';
let rangeEnd = '';
const labels = ['Vigencia','Acto administrativo','Publicación','Despublicación','Documentos'];
const displayDate = date => date ? date.split('-').reverse().join('/') : 'No aplica';
function symbol(name) {
  const icon = document.createElement('span');
  icon.className = 'material-symbols-rounded';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = name;
  return icon;
}

function emptyState(title, description, icon = 'search_off') {
  const state = document.createElement('div');
  state.className = 'empty-state';
  const heading = document.createElement('strong');
  heading.textContent = title;
  const body = document.createElement('p');
  body.textContent = description;
  state.append(symbol(icon), heading, body);
  return state;
}

function updateTypes() {
  const selected = type.value;
  const area = getCategory();
  const available = area === 'cobro' ?
    [...new Set(['Aviso', 'Edicto', ...records.filter(record => record.categoria === area && record.estado === 'Publicada').map(record => record.tipo)])] : types;
  type.replaceChildren(new Option('Seleccione una opción', ''), ...available.map(item => new Option(item)));
  type.value = available.includes(selected) ? selected : '';
  updateFields();
}

function updateFields() {
  const isAuction = type.value === 'Notificación Remates Tributarios';
  $('id-label-text').textContent = isAuction ? 'Número de documento' : 'Documento, CHIP o placa';
  identifier.inputMode = isAuction ? 'numeric' : 'text';
  identifier.pattern = isAuction ? '[0-9]{5,15}' : '.+';
  identifier.title = isAuction ? 'Ingresa entre 5 y 15 dígitos.' : 'Ingresa un documento, CHIP o placa.';
}

function downloadLink(record, url, name) {
  const link = document.createElement('a');
  link.className = 'pdf';
  link.href = url;
  link.download = name + '-ejemplo.pdf';
  link.append('Descargar PDF', symbol('download'));
  link.setAttribute('aria-label', 'Descargar ' + name + ' de ' + record.acto);
  return link;
}

const documents = $('documents');

function formattedFileSize(file) {
  const encoded = file.url.startsWith('data:') ? file.url.split(',')[1] : '';
  const bytes = file.size ?? (encoded ? Math.floor(encoded.replace(/=+$/, '').length * 3 / 4) : null);
  if (bytes === null) return '';
  if (bytes < 1024) return bytes + ' B';
  const megabytes = bytes >= 1024 * 1024;
  const amount = bytes / (megabytes ? 1024 * 1024 : 1024);
  return amount.toLocaleString('es-CO', { maximumFractionDigits: 1 }) + (megabytes ? ' MB' : ' KB');
}

function filesFor(record, fallbackName = 'Constancia de publicación') {
  return record?.files ?? (record?.pdf ? [{ url: record.pdf, name: fallbackName + '.pdf' }] : []);
}

function documentAction(record) {
  const mainName = 'Constancia-' + record.tipo.replaceAll(' ', '-') + '-' + record.vigencia;
  const files = filesFor(record, mainName);
  if (!files.length) return 'No aplica';
  const filename = file => file.name.replace(/\.pdf$/i, '');
  if (files.length === 1) return downloadLink(record, files[0].url, filename(files[0]));

  const button = document.createElement('button');
  button.type = 'button';
  button.append('Ver documentos', symbol('description'));
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    $('document-reference').textContent = record.acto;
    $('document-dates').textContent = 'Año: ' + record.vigencia +
      ' | Publicación: ' + displayDate(record.fechaPublicacion) +
      ' | Despublicación: ' + displayDate(record.fechaDespublicacion);
    $('document-links').replaceChildren(...files.map(file => {
      const item = $('document-row').content.firstElementChild.cloneNode(true);
      item.querySelector('strong').textContent = file.name;
      const size = item.querySelector('small');
      size.textContent = formattedFileSize(file);
      size.hidden = !size.textContent;
      const link = item.querySelector('a');
      link.href = file.url;
      link.download = file.name;
      link.setAttribute('aria-label', 'Descargar PDF: ' + file.name);
      return item;
    }));
    documents.showModal();
  });
  return button;
}

const pageSize = 10;
let currentPage = 1;
let lastMatches = [];
function showResults(matches) {
  lastMatches = matches;
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  currentPage = Math.min(currentPage, pages);
  const start = (currentPage - 1) * pageSize;
  $('page-summary').textContent = matches.length ? `Mostrando ${start + 1} a ${Math.min(start + pageSize, matches.length)} de ${matches.length}` : '';
  $('page-number').textContent = currentPage;
  $('previous-page').disabled = currentPage === 1;
  $('next-page').disabled = currentPage === pages;
  const hasMatches = matches.length > 0;
  $('results-pagination').hidden = !hasMatches;
  $('count').textContent = matches.length === 1 ? '1 resultado' : matches.length + ' resultados';
  $('list').hidden = !hasMatches;
  $('results-empty').hidden = hasMatches;
  $('results-empty').replaceChildren(...(hasMatches ? [] : [
    emptyState('Sin resultados', 'Revisa la identificación o cambia los filtros y vuelve a buscar.')
  ]));
  const rows = matches.slice(start, start + pageSize).map(record => {
    const tr = document.createElement('tr');
    tr.setAttribute('role','row');
    const values = [record.vigencia, record.acto, displayDate(record.fechaPublicacion), displayDate(record.fechaDespublicacion), documentAction(record)];
    values.forEach((value, index) => {
      const td = tr.insertCell();
      td.setAttribute('role','cell');
      td.dataset.label = labels[index];
      td.classList.toggle('muted', index === 3 && !record.fechaDespublicacion);
      td.append(value);
    });
    return tr;
  });
  $('rows').replaceChildren(...rows);
}

function clearSearchError() {
  $('search-error').hidden = true;
}

for (const option of category) option.addEventListener('change', () => {
  updateTypes();
  clearSearchError();
});
type.addEventListener('change', () => {
  updateFields();
  clearSearchError();
});
identifier.addEventListener('input', clearSearchError);

async function search(filters) {
  const normalize = value => value.toUpperCase().replace(/[\s.-]+/g, '');
  const doc = normalize(filters.identifier);
  await applyScheduledWithdrawals();
  const matches = records.filter(row =>
    belongsToPublicList(row) && row.documento.split(',').some(value => normalize(value) === doc) && row.tipo === filters.type &&
    row.categoria === filters.category &&
    (!filters.start || row.fechaPublicacion >= filters.start) &&
    (!filters.end || row.fechaPublicacion <= filters.end));
  matches.sort((a,b) => b.fechaPublicacion.localeCompare(a.fechaPublicacion));
  currentPage = 1;
  showResults(matches);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const error = $('search-error');
  const doc = identifier.value.trim();
  const invalidDocument = type.value === 'Notificación Remates Tributarios' && !/^[0-9]{5,15}$/.test(doc);
  if (!type.value || !doc || invalidDocument) {
    error.textContent = !type.value ? 'Selecciona el tipo de publicación.' :
      invalidDocument ? 'Ingresa un número de documento de 5 a 15 dígitos.' : 'Ingresa el documento, CHIP o placa.';
    error.hidden = false;
    (!type.value ? type : identifier).focus();
    return;
  }
  error.hidden = true;
  const results = $('results');
  const submit = form.querySelector('[type="submit"]');
  if (submit.disabled) return;
  const filters = { identifier: doc, category: getCategory(), type: type.value, start: rangeStart, end: rangeEnd };
  results.hidden = false;
  results.setAttribute('aria-busy', 'true');
  $('list').hidden = $('results-empty').hidden = true;
  $('count').textContent = '';
  $('results-loading').hidden = false;
  submit.disabled = true;
  try {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await search(filters);
  } finally {
    $('results-loading').hidden = true;
    results.removeAttribute('aria-busy');
    submit.disabled = false;
  }
  results.focus({ preventScroll: true });
  results.scrollIntoView({ block: 'nearest' });
});
form.addEventListener('reset', () => requestAnimationFrame(() => {
  if (location.hash === '#consulta-cobro') selectCategory('cobro');
  type.value = '';
  identifier.value = '';
  updateTypes();
  resetRange();
  closeCalendar();
  clearSearchError();
  [...category].find(option => option.checked)?.focus();
}));

const adminStorageKey = 'hacienda-notificaciones-demo-v1';
const adminUser = 'Laura Gómez';
const localDay = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Bogota' });
records.forEach((record, index) => {
  const end = record.fechaDespublicacion;
  Object.assign(record, {
    id: String(index + 1),
    estado: end && end <= localDay() ? 'Despublicada' : 'Publicada',
    fechaProgramadaDespublicacion: end
  });
});
records[0].files = [
  { url: records[0].pdf, name: 'Constancia de publicación.pdf' },
  { url: records[1].pdf, name: 'Anexo de ejemplo.pdf' }
];
records.push(
  { id: 'draft', estado: 'Borrador', categoria: 'cobro', tipo: 'Facturación - Resolución Facturación', documento: 'BGT456', vigencia: '2025', acto: 'Resolución de facturación', fechaPublicacion: null, fechaDespublicacion: null, pdf: records[0].pdf },
  { id: 'historical', estado: 'Despublicada', categoria: 'cobro', tipo: 'Aviso', documento: '80027242', vigencia: '2020', acto: 'Aviso histórico de cobro', fechaPublicacion: '2020-05-14', fechaDespublicacion: '2020-05-24', pdf: records[0].pdf }
);
const scheduledSamples = [7, 14, 21].map((days, index) => {
  const date = new Date(Date.now() + days * 86400000)
    .toLocaleDateString('sv-SE', { timeZone: 'America/Bogota' });
  return {
    id: 'scheduled-example-' + (index + 1), estado: 'Programada',
    categoria: index === 1 ? 'cobro' : 'tributarias', tipo: 'Aviso',
    documento: String(1000000401 + index), vigencia: date.slice(0, 4),
    acto: ['Aviso programado de impuesto predial', 'Aviso programado de cobro', 'Aviso programado de industria y comercio'][index],
    fechaPublicacion: date, fechaHoraPublicacion: date + 'T09:00',
    fechaDespublicacion: null, pdf: records[0].pdf
  };
});
records.push(...scheduledSamples);
let audit = [];
let adminDatabase = null;
let adminSaveQueue = Promise.resolve();

async function loadAdminStorage() {
  let stored;
  try {
    adminDatabase = await new Promise((resolve, reject) => {
      const request = indexedDB.open(adminStorageKey, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('demo');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    stored = await new Promise((resolve, reject) => {
      const request = adminDatabase.transaction('demo').objectStore('demo').get('state');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch { /* Some browsers restrict persistent storage for local files. */ }
  if (!stored) {
    try { stored = JSON.parse(localStorage.getItem(adminStorageKey)); }
    catch { /* The initial demo records are available without storage. */ }
  }
  if (Array.isArray(stored?.records) && Array.isArray(stored?.audit)) {
    const ids = new Set(stored.records.map(record => record.id));
    const restored = stored.records.map(record => ({
      ...record,
      fechaProgramadaDespublicacion: record.fechaProgramadaDespublicacion ??
        (record.estado === 'Publicada' ? record.fechaDespublicacion : null)
    }));
    records.splice(0, records.length, ...restored, ...scheduledSamples.filter(record => !ids.has(record.id)));
    audit = stored.audit;
  }
}

async function persistAdminState(state) {
  if (!adminDatabase) {
    localStorage.setItem(adminStorageKey, JSON.stringify(state));
    return;
  }
  await new Promise((resolve, reject) => {
    const transaction = adminDatabase.transaction('demo', 'readwrite');
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(transaction.error);
    transaction.objectStore('demo').put(state, 'state');
  });
}

const adminFilters = ['admin-search', 'admin-class', 'admin-state', 'admin-year'].map($);
const confirmDialog = $('admin-confirm');
let pendingAction = null;
let toastTimer;
const searchKey = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function notifyAdmin(message, error = false) {
  const toast = $('admin-toast');
  clearTimeout(toastTimer);
  $('admin-toast-message').textContent = message;
  toast.querySelector('.toast-icon').replaceChildren(symbol(error ? 'error' : 'check_circle'));
  toast.classList.toggle('error', error);
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 6500);
}

function tableRow(values, headers = []) {
  const row = document.createElement('tr');
  values.forEach((value, index) => {
    const cell = row.insertCell();
    if (headers[index]) cell.dataset.label = headers[index].textContent;
    cell.append(value);
  });
  return row;
}

function emptyAdminRow(message, columns) {
  const row = tableRow([emptyState('Sin resultados', message)]);
  row.cells[0].colSpan = columns;
  return row;
}

function textGroup(main, secondary, emphasized = false) {
  const group = document.createElement('div');
  const name = document.createElement(emphasized ? 'strong' : 'span');
  const caption = document.createElement('small');
  name.textContent = main;
  caption.textContent = secondary;
  group.append(name, caption);
  return group;
}

function actionButton(label, record, style, run) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'row-action ' + style;
  button.textContent = label;
  button.setAttribute('aria-label', label + ' ' + record.acto);
  button.addEventListener('click', run);
  return button;
}

function renderAdmin() {
  const [query, categoryFilter, stateFilter, yearFilter] = adminFilters.map(input => input.value);
  const years = [...new Set(records.map(record => record.vigencia))].sort().reverse();
  const yearSelect = $('admin-year');
  yearSelect.replaceChildren(new Option('Todos', ''), ...years.map(year => new Option(year)));
  yearSelect.value = years.includes(yearFilter) ? yearFilter : '';
  const headers = $('admin-rows').closest('table').tHead.rows[0].cells;
  const rows = records.filter(record =>
    searchKey(record.acto + ' ' + record.documento + ' ' + adminUser).includes(searchKey(query.trim())) &&
    (!categoryFilter || record.categoria === categoryFilter) &&
    (!stateFilter || record.estado === stateFilter) &&
    (!yearSelect.value || record.vigencia === yearSelect.value)
  ).map(record => {
    const badge = document.createElement('span');
    badge.className = 'admin-state ' + record.estado.toLowerCase();
    badge.append(record.estado);
    const actions = document.createElement('span');
    actions.className = 'row-actions';
    const published = ['Publicada', 'Programada'].includes(record.estado);
    actions.append(
      actionButton('Editar', record, '', () => {
        location.hash = 'editar-notificacion/' + encodeURIComponent(record.id);
      }),
      actionButton(published ? 'Despublicar' : 'Publicar', record, published ? 'unpublish' : 'publish', () => confirmPublication(record))
    );
    const row = tableRow([
      textGroup(record.acto, record.documento, true),
      textGroup(record.categoria === 'cobro' ? 'Cobro' : 'Tributarias', record.tipo),
      record.vigencia, record.fechaHoraPublicacion && (record.fechaPublicacion || record.estado === 'Programada') ? displayPublication(record.fechaHoraPublicacion) : displayDate(record.fechaPublicacion), badge, actions
    ], headers);
    row.dataset.notificationId = record.id;
    return row;
  });
  $('admin-rows').replaceChildren(...(rows.length ? rows : [emptyAdminRow('No se encontraron notificaciones con estos filtros.', 6)]));

}

function saveAdmin(record, action, reportError = message => notifyAdmin(message, true), user = adminUser, expectedRecord = null) {
  const operation = adminSaveQueue.then(() => {
    if (expectedRecord && !records.includes(expectedRecord)) return false;
    return commitAdmin(record, action, reportError, user);
  });
  adminSaveQueue = operation.catch(() => {});
  return operation;
}

async function commitAdmin(record, action, reportError, user) {
  const next = records.some(item => item.id === record.id) ?
    records.map(item => item.id === record.id ? record : item) : [...records, record];
  const previous = records.find(item => item.id === record.id);
  const date = new Date().toISOString();
  const actions = Array.isArray(action) ? action : [action];
  const events = [...actions.map(event => ({ action: event, title: record.acto, date, user,
    identifier: record.documento, detail: describeAudit(event, event === 'Creación' ? { ...record, estado: 'Borrador' } : record, previous) })), ...audit];
  try {
    await persistAdminState({ records: next, audit: events });
  } catch {
    reportError('El navegador no pudo guardar el cambio. Verifica el almacenamiento e inténtalo de nuevo.');
    return false;
  }
  records.splice(0, records.length, ...next);
  audit = events;
  renderAdmin();
  return true;
}

const bogotaDateTime = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});
const publicationTime = value => Date.parse(value + ':00-05:00');
const isFuturePublication = record => Boolean(record.fechaHoraPublicacion && publicationTime(record.fechaHoraPublicacion) > Date.now());
const displayPublication = value => displayDate(value.slice(0, 10)) + ' ' + value.slice(11);
const belongsToPublicList = record => record.estado === 'Publicada' &&
  (!record.fechaProgramadaDespublicacion || record.fechaProgramadaDespublicacion > localDay());

let scheduleUpdate = null;
async function applyScheduledWithdrawals() {
  if (scheduleUpdate) return scheduleUpdate;
  scheduleUpdate = (async () => {
    const fail = message => notifyAdmin(message, true);
    for (const row of records.filter(record => record.estado === 'Programada' && !isFuturePublication(record))) {
      const withdrawn = row.fechaProgramadaDespublicacion && row.fechaProgramadaDespublicacion <= localDay();
      await saveAdmin({
        ...row, estado: withdrawn ? 'Despublicada' : 'Publicada',
        fechaDespublicacion: withdrawn ? row.fechaProgramadaDespublicacion : null
      }, withdrawn ? 'Despublicación' : 'Publicación', fail, 'Sistema', row);
    }
    for (const row of records.filter(record => record.estado === 'Publicada' &&
      record.fechaProgramadaDespublicacion && record.fechaProgramadaDespublicacion <= localDay())) {
      await saveAdmin({ ...row, estado: 'Despublicada', fechaDespublicacion: row.fechaProgramadaDespublicacion },
        'Despublicación', fail, 'Sistema', row);
    }
  })();
  try { await scheduleUpdate; }
  finally { scheduleUpdate = null; }
}

function confirmPublication(record, creationAction = null) {
  if (!creationAction && record.formularioCompleto && record.estado === 'Borrador' &&
      (!record.tipo || !record.vigencia || !record.mes || !record.documento.split(',').some(value => value.trim()) || !record.files?.length ||
       (record.fechaProgramadaDespublicacion && record.fechaProgramadaDespublicacion <= localDay()))) {
    location.hash = 'editar-notificacion/' + encodeURIComponent(record.id);
    return;
  }
  const publish = !['Publicada', 'Programada'].includes(record.estado);
  const scheduled = publish && isFuturePublication(record);
  pendingAction = { id: record.id, publish, draft: creationAction ? record : null, creationAction };
  $('admin-confirm-error').hidden = true;
  confirmDialog.returnValue = '';
  $('admin-confirm-title').textContent = scheduled ? '¿Programar esta notificación?' : publish ? '¿Publicar esta notificación?' : '¿Despublicar esta notificación?';
  const name = document.createElement('strong');
  name.textContent = '«' + record.acto + '»';
  $('admin-confirm-message').replaceChildren(name, publish ?
    (scheduled ? ' será visible para la ciudadanía desde el ' + displayPublication(record.fechaHoraPublicacion) + ' (hora de Bogotá).' : ' será visible para la ciudadanía al confirmar.') : (record.estado === 'Programada' ? ' se retirará de la programación.' : ' dejará de mostrarse en la consulta ciudadana.'));
  $('admin-confirm-extra').hidden = publish;
  const action = $('admin-confirm-action');
  action.textContent = scheduled ? 'Programar' : publish ? 'Publicar' : 'Despublicar';
  action.classList.toggle('danger', !publish);
  confirmDialog.showModal();
}

confirmDialog.addEventListener('close', () => { pendingAction = null; });

confirmDialog.querySelector('form').addEventListener('submit', async event => {
  if (event.submitter?.value !== 'confirm') return;
  event.preventDefault();
  if (!pendingAction) return;
  const { id, publish, draft, creationAction } = pendingAction;
  const record = draft || records.find(item => item.id === id);
  const showError = message => {
    const error = $('admin-confirm-error');
    error.textContent = message;
    error.hidden = false;
  };
  if (!record || publish === ['Publicada', 'Programada'].includes(record.estado)) {
    showError('El estado de la notificación cambió. Cierra esta ventana y revisa el listado.');
    return;
  }

  const date = localDay();
  const scheduled = publish && isFuturePublication(record);
  const retainDate = publish && record.estado !== 'Despublicada';
  const publicationAt = retainDate ? record.fechaHoraPublicacion : publish ? '' : record.fechaHoraPublicacion;
  const publicationDay = publicationAt?.slice(0, 10) || date;
  const end = publish && record.tipo === 'Edicto' && (record.fechaHoraPublicacion || record.formularioCompleto) ?
    tenthBusinessDay(publicationDay) : record.fechaProgramadaDespublicacion;
  if (publish && end && end <= date) {
    showError('La fecha de despublicación ya pasó. Revisa la fecha de publicación antes de continuar.');
    return;
  }
  const next = { ...record, estado: scheduled ? 'Programada' : publish ? 'Publicada' : 'Despublicada',
    fechaHoraPublicacion: publicationAt,
    fechaPublicacion: publish ? publicationDay : record.fechaPublicacion,
    fechaProgramadaDespublicacion: end,
    fechaDespublicacion: publish ? null : date };
  const eventName = publish ? 'Publicación' : 'Despublicación';
  const action = creationAction ? [eventName, creationAction] : eventName;
  const submit = $('admin-confirm-action');
  if (submit.disabled) return;
  submit.disabled = true;
  const saved = await saveAdmin(next, action, showError);
  submit.disabled = false;
  if (!saved) return;

  confirmDialog.close('confirm');
  if (creationAction) location.hash = 'admin';
  const row = [...$('admin-rows').rows].find(item => item.dataset.notificationId === id);
  const focusResult = () => (row?.querySelector('.publish, .unpublish') || $('admin-state')).focus({ preventScroll: true });
  if (creationAction) requestAnimationFrame(focusResult);
  else focusResult();
  notifyAdmin(scheduled ? 'La publicación se programó correctamente.' : creationAction === 'Creación' ? 'La notificación se creó correctamente.' : publish ? 'La notificación se publicó correctamente y ya está disponible para consulta.' :
    'La notificación se despublicó correctamente y ya no está disponible para consulta.');
});

function readPDF(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, size: file.size, url: reader.result });
    reader.onerror = () => reject(new Error('No se pudo leer el PDF.'));
    reader.readAsDataURL(file);
  });
}

for (const filter of adminFilters) filter.addEventListener('input', renderAdmin);
$('admin-new').addEventListener('click', () => { location.hash = 'nueva-notificacion'; });


const auditExamples = [
  ['2026-11-17T10:15', 'Marta Rodríguez', 'Publicación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se publicó la notificación en el portal web. Su estado cambió de Pendiente a Publicada.'],
  ['2026-11-17T09:52', 'Marta Rodríguez', 'Modificación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se agregó una identificación al edicto. El total pasó de 1 a 2.'],
  ['2026-11-17T09:40', 'Marta Rodríguez', 'Modificación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se agregó la primera norma asociada al edicto.'],
  ['2026-11-17T09:22', 'Juan Pérez', 'Modificación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se actualizó la fecha de notificación del aviso del 8 al 9 de noviembre de 2021.'],
  ['2026-11-17T08:55', 'Marta Rodríguez', 'Modificación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se adjuntaron dos documentos PDF al edicto. El total pasó de 1 a 3.'],
  ['2026-11-16T11:30', 'Luis Gómez', 'Creación', 'Edicto de cobro coactivo 2026', 'ECC-2026', 'Se creó una notificación de tipo Edicto tributario para la vigencia 2026.'],
  ['2026-11-15T00:00', 'Sistema', 'Despublicación', 'Edicto – Vehículos 2023', 'VEH-2023', 'El sistema retiró el edicto de la consulta ciudadana. Su estado cambió de Publicada a Despublicada.'],
  ['2026-11-12T14:20', 'Laura Gómez', 'Creación', 'Resolución de facturación', 'BGT456', 'Se creó la resolución en estado Borrador con el identificador BGT456.'],
  ['2026-03-12T10:00', 'Laura Gómez', 'Publicación', 'Edicto de obligaciones tributarias', 'AAA0012ABCD', 'Se publicó la notificación como edicto tributario. Su despublicación automática quedó programada para el 27 de marzo de 2026.'],
  ['2026-03-12T08:30', 'Laura Gómez', 'Publicación', 'Aviso de obligaciones tributarias', '1020304050', 'Se publicó el aviso en la consulta ciudadana. Esta publicación no tiene fecha de despublicación.'],
  ['2020-05-14T11:00', 'Laura Gómez', 'Publicación', 'Notificación por aviso – Impuesto predial 2019', '80027242', 'Se publicó en la consulta ciudadana el aviso del impuesto predial correspondiente a la vigencia 2019.']
].map(([date, user, action, title, identifier, detail]) => ({ date: date + ':00-05:00', user, action, title, identifier, detail }));

const auditTimeZone = 'America/Bogota';
const auditDates = new Intl.DateTimeFormat('sv-SE', { timeZone: auditTimeZone });
const auditDayLabels = new Intl.DateTimeFormat('es-CO', { dateStyle: 'long', timeZone: auditTimeZone });
const auditTimes = new Intl.DateTimeFormat('es-CO', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: auditTimeZone });
const auditForm = $('audit-filters');
let auditPage = 1;
let auditAction = '';
let auditMatches = [];

function describeAudit(action, record, previous) {
  switch (action) {
    case 'Creación':
      return 'Se creó la notificación de tipo ' + record.tipo + ' para la vigencia ' + record.vigencia + ' en estado Borrador.';
    case 'Publicación':
      if (record.estado === 'Programada') return 'Se programó la publicación para el ' + displayPublication(record.fechaHoraPublicacion) + ' (hora de Bogotá).';
      return 'Se publicó la notificación en la consulta ciudadana. Su estado cambió de ' + (previous?.estado || 'Borrador') + ' a Publicada.';
    case 'Despublicación':
      if (previous?.estado === 'Programada') return 'Se canceló la publicación programada de la notificación.';
      return 'Se retiró la notificación de la consulta ciudadana. Su estado cambió de Publicada a Despublicada.';
    case 'Modificación': {
      const fields = [['acto', 'título'], ['categoria', 'clase'], ['tipo', 'tipo de publicación'], ['documento', 'identificación'], ['vigencia', 'vigencia'], ['files', 'documentos PDF'], ['normatividad', 'normatividad'], ['enlaceAdicional', 'enlace adicional'], ['fechaHoraPublicacion', 'fecha de publicación'], ['fechaProgramadaDespublicacion', 'fecha de despublicación']];
      const changed = fields.filter(([key]) => record[key] !== previous?.[key]).map(([, label]) => label);
      return changed.length ? 'Se actualizaron los siguientes campos: ' + changed.join(', ') + '.' : 'Se guardó la notificación.';
    }
    default:
      return 'Se registró la acción sobre la notificación.';
  }
}

function renderAudit() {
  const all = [...audit, ...auditExamples].map(event => ({ ...event,
    user: event.user || adminUser, stamp: new Date(event.date)
  })).sort((a, b) => b.stamp - a.stamp);
  const userSelect = $('audit-user');
  const user = userSelect.value;
  userSelect.replaceChildren(new Option('Todos los usuarios', ''), ...[...new Set(all.map(event => event.user))].sort((a, b) => a.localeCompare(b, 'es')).map(name => new Option(name)));
  userSelect.value = user;
  const query = searchKey($('audit-search').value.trim());
  const from = $('audit-from').value;
  const to = $('audit-to').value;
  const invalid = Boolean(from && to && from > to);
  $('audit-range-error').hidden = !invalid;
  $('audit-to').setAttribute('aria-invalid', String(invalid));

  const types = ['', 'Creación', 'Modificación', 'Publicación', 'Despublicación'];
  const typesContainer = $('audit-types');
  const focusedType = typesContainer.contains(document.activeElement);
  typesContainer.replaceChildren(...types.map(type => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(type === auditAction));
    const count = type ? all.filter(event => event.action === type).length : all.length;
    const number = document.createElement('strong');
    number.textContent = count;
    button.append((type || 'Todas') + ' ', number);
    button.addEventListener('click', () => {
      auditAction = type;
      auditPage = 1;
      renderAudit();
    });
    return button;
  }));
  if (focusedType) typesContainer.querySelector('[aria-pressed="true"]').focus();

  auditMatches = invalid ? [] : all.filter(event => {
    const day = auditDates.format(event.stamp);
    const identifier = event.identifier || records.find(record => record.acto === event.title)?.documento || '';
    return (!auditAction || event.action === auditAction) && (!user || event.user === user) &&
      (!from || day >= from) && (!to || day <= to) &&
      searchKey([event.user, event.title, identifier].join(' ')).includes(query);
  });
  renderAuditPage();
}

function renderAuditPage() {
  const size = 10;
  const total = auditMatches.length;
  const last = Math.max(1, Math.ceil(total / size));
  auditPage = Math.min(auditPage, last);
  const start = (auditPage - 1) * size;
  const rows = [];
  const headers = $('audit-rows').closest('table').tHead.rows[0].cells;
  let previousDay = '';
  for (const event of auditMatches.slice(start, start + size)) {
    const day = auditDates.format(event.stamp);
    if (day !== previousDay) {
      const group = document.createElement('tr');
      const label = document.createElement('th');
      label.colSpan = 5;
      label.className = 'day-group';
      label.textContent = auditDayLabels.format(event.stamp);
      group.append(label);
      rows.push(group);
      previousDay = day;
    }
    const badge = document.createElement('span');
    badge.className = 'audit-event';
    badge.dataset.action = event.action;
    badge.textContent = event.action;
    const title = document.createElement('span');
    title.className = 'audit-publication-title';
    title.textContent = title.title = event.title;
    rows.push(tableRow([auditTimes.format(event.stamp), event.user, badge, title, event.detail || 'Se registró el evento de ' + event.action.toLowerCase() + ' en la notificación.'], headers));
  }
  $('audit-rows').replaceChildren(...rows);
  $('audit-table').hidden = $('audit-pagination').hidden = total === 0;
  $('audit-empty').hidden = total > 0;
  $('audit-export').disabled = total === 0;
  $('audit-summary').textContent = total ? 'Mostrando ' + (start + 1) + '–' + Math.min(start + size, total) + ' de ' + total : '';

  function pageControl(label, destination, disabled = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.disabled = disabled;
    if (label === String(auditPage)) button.setAttribute('aria-current', 'page');
    button.addEventListener('click', () => {
      auditPage = destination;
      renderAuditPage();
      $('audit-table').focus();
    });
    return button;
  }

  const numbers = [...new Set([1, auditPage - 1, auditPage, auditPage + 1, last])].filter(number => number >= 1 && number <= last).sort((a, b) => a - b);
  const controls = [pageControl('Anterior', auditPage - 1, auditPage === 1)];
  numbers.forEach((number, index) => {
    if (index && number > numbers[index - 1] + 1) {
      const gap = document.createElement('span');
      gap.textContent = '…';
      controls.push(gap);
    }
    controls.push(pageControl(String(number), number));
  });
  controls.push(pageControl('Siguiente', auditPage + 1, auditPage === last));
  $('audit-pages').replaceChildren(...controls);
}

auditForm.addEventListener('submit', event => event.preventDefault());
auditForm.addEventListener('input', () => { auditPage = 1; renderAudit(); });
auditForm.addEventListener('reset', () => requestAnimationFrame(() => {
  auditAction = '';
  auditPage = 1;
  renderAudit();
}));
$('audit-empty').prepend(emptyState('Sin cambios', 'Ajusta el rango de fechas o el tipo de evento.', 'history'));
$('audit-clear').addEventListener('click', () => {
  auditForm.reset();
  $('audit-search').focus();
});
$('audit-export').addEventListener('click', () => {
  const rows = [['Fecha', 'Hora', 'Usuario', 'Acción', 'Publicación / Título', 'Identificador', 'Detalle de trazabilidad'],
    ...auditMatches.map(event => [auditDates.format(event.stamp), auditTimes.format(event.stamp), event.user,
      event.action, event.title, event.identifier || '', event.detail || 'Se registró el evento de ' + event.action.toLowerCase() + ' en la notificación.'])];
  const quote = value => {
    const cell = String(value);
    const safe = /^\s*[=+@-]|^[\t\r\n]/.test(cell) ? "'" + cell : cell;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  const csv = rows.map(row => row.map(quote).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Registro_de_auditoria.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const creationForm = $('creation-form');
const creationFields = creationForm.elements;
const creationKinds = [
  ['Edicto', 'Notificación por edicto'], ['Aviso', 'Notificación por aviso'],
  ['facturacion', 'Notificación facturación'], ['Notificación Remates Tributarios', 'Notificación Remates Tributarios']
];
let creationRecord = null;
let creationFiles = [];
let creationBusy = false;
let creationSession = 0;

function creationTypeOptions() {
  const chosen = creationFields.kind.value;
  const available = creationFields.area.value === 'cobro' ? creationKinds.slice(0, 2) : creationKinds;
  creationFields.kind.replaceChildren(new Option('Selecciona una opción', ''), ...available.map(([value, label]) => new Option(label, value)));
  creationFields.kind.value = available.some(([value]) => value === chosen) ? chosen : '';
}

const recipientTypes = [
  ['document', 'Documentos de identidad'], ['chip', 'CHIP'],
  ['plate', 'Placas'], ['review', 'Por revisar']
];
let registeredRecipients = [];
let recipientNotice = '';

function recipientKey(value) {
  return value.trim().toUpperCase().replace(/[.-]/g, '');
}

function recipientKind(value, kind) {
  const key = recipientKey(value);
  if (!/^[A-Z0-9]+(?:[.-][A-Z0-9]+)*$/.test(value)) return 'review';
  if (/^[0-9]{5,15}$/.test(key)) return 'document';
  if (kind === 'Notificación Remates Tributarios') return 'review';
  if (/^[A-Z]{3}\d{4}[A-Z]{3,4}$/.test(key)) return 'chip';
  if (/^[A-Z]{3}(?:\d{3}|\d{2}[A-Z])$/.test(key)) return 'plate';
  return 'review';
}

function recipientBatch() {
  const tokens = creationFields.recipients.value.trim().toUpperCase().split(/[\s,;]+/).filter(Boolean);
  const keys = new Set(registeredRecipients.map(recipientKey));
  const fresh = [];
  let duplicates = 0;
  for (const token of tokens) {
    const key = recipientKey(token) || token;
    if (keys.has(key)) duplicates++;
    else {
      keys.add(key);
      fresh.push(token);
    }
  }
  return { fresh, duplicates, count: tokens.length };
}

function renderRecipients() {
  const batch = recipientBatch();
  const hasText = Boolean(creationFields.recipients.value);
  $('recipient-clear').disabled = !hasText;
  $('recipient-add').disabled = !batch.count;
  $('recipient-count').textContent = batch.count ? batch.fresh.length + ' nuevos · ' + batch.duplicates + ' duplicados' :
    recipientNotice || 'Puede pegar varios valores a la vez.';

  const filter = $('recipient-type').value;
  const query = recipientKey($('recipient-search').value);
  const entries = registeredRecipients.filter(value => recipientKey(value).includes(query));
  const groups = [];
  for (const [kind, title] of recipientTypes) {
    if (filter && filter !== kind) continue;
    const values = entries.filter(value => recipientKind(value, creationFields.kind.value) === kind);
    if (!values.length) continue;
    const group = document.createElement('section');
    group.className = 'recipient-group';
    group.dataset.kind = kind;
    const heading = document.createElement('div');
    heading.className = 'recipient-group-heading';
    const name = document.createElement('h4');
    name.textContent = title;
    const count = document.createElement('span');
    count.className = 'recipient-group-count';
    count.textContent = values.length;
    const hint = document.createElement('small');
    hint.textContent = kind === 'review' ? 'Identificaciones pendientes de revisión.' : 'Identificaciones registradas';
    heading.append(name, count, hint);
    const chips = document.createElement('ul');
    chips.className = 'recipient-chips';
    for (const value of values) {
      const chip = document.createElement('li');
      chip.className = 'recipient-chip';
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.append(symbol('close'));
      remove.setAttribute('aria-label', 'Quitar ' + value);
      remove.dataset.recipient = value;
      chip.append(value, remove);
      chips.append(chip);
    }
    group.append(heading, chips);
    groups.push(group);
  }
  $('recipient-groups').replaceChildren(...groups);
}

$('recipient-clear').addEventListener('click', () => {
  creationFields.recipients.value = '';
  recipientNotice = '';
  refreshCreation();
  creationFields.recipients.focus();
});
$('recipient-add').addEventListener('click', () => {
  const { fresh, duplicates } = recipientBatch();
  registeredRecipients.push(...fresh);
  creationFields.recipients.value = '';
  recipientNotice = fresh.length + ' agregados · ' + duplicates + ' duplicados omitidos';
  $('creation-error').hidden = true;
  refreshCreation();
  creationFields.recipients.focus();
});
$('recipient-groups').addEventListener('click', event => {
  const button = event.target.closest('button[data-recipient]');
  if (!button) return;
  const index = registeredRecipients.indexOf(button.dataset.recipient);
  if (index < 0) return;
  const buttons = [...$('recipient-groups').querySelectorAll('button[data-recipient]')];
  const adjacent = buttons[buttons.indexOf(button) + 1] || buttons[buttons.indexOf(button) - 1];
  registeredRecipients.splice(index, 1);
  refreshCreation();
  const next = [...$('recipient-groups').querySelectorAll('button[data-recipient]')].find(item => item.dataset.recipient === adjacent?.dataset.recipient);
  (next || $('recipient-search')).focus();
});

function tenthBusinessDay(start) {
  const day = new Date(start + 'T00:00:00Z');
  const years = new Map();
  const key = date => date.toISOString().slice(0, 10);
  function holidays(year) {
    if (years.has(year)) return years.get(year);
    const fixed = ['01-01','05-01','07-20','08-07','12-08','12-25'];
    const days = new Set(fixed.map(value => year + '-' + value));
    for (const value of ['01-06','03-19','06-29','08-15','10-12','11-01','11-11']) {
      const date = new Date(year + '-' + value + 'T00:00:00Z');
      date.setUTCDate(date.getUTCDate() + (8 - date.getUTCDay()) % 7);
      days.add(key(date));
    }
    // Gregorian computus, then offsets for Holy Week and the movable Mondays.
    const golden = year % 19;
    const century = Math.floor(year / 100);
    const correction = (19 * golden + century - Math.floor(century / 4) -
      Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3) + 15) % 30;
    const weekday = (32 + 2 * (century % 4) + 2 * Math.floor((year % 100) / 4) - correction - year % 4) % 7;
    const offset = correction + weekday - 7 * Math.floor((golden + 11 * correction + 22 * weekday) / 451) + 114;
    const easter = new Date(Date.UTC(year, Math.floor(offset / 31) - 1, offset % 31 + 1));
    for (const shift of [-3, -2, 43, 64, 71]) {
      const date = new Date(easter);
      date.setUTCDate(date.getUTCDate() + shift);
      days.add(key(date));
    }
    years.set(year, days);
    return days;
  }
  let remaining = 10;
  while (remaining) {
    day.setUTCDate(day.getUTCDate() + 1);
    if (day.getUTCDay() % 6 && !holidays(day.getUTCFullYear()).has(key(day))) remaining--;
  }
  return key(day);
}

function configuration() {
  const at = creationFields.publicationAt.value;
  const edict = creationFields.kind.value === 'Edicto';
  const link = creationFields.referenceUrl.value.trim();
  let error = '';
  if (!at) error = 'Seleccione la fecha y hora de publicación.';
  else if (!creationRecord && at.slice(0, 10) < localDay()) error = 'La fecha de publicación debe ser hoy o posterior.';
  else if (link) {
    try {
      if (!['http:', 'https:'].includes(new URL(link).protocol)) throw new Error();
    } catch { error = 'Ingrese un enlace válido que empiece por https:// o http://.'; }
  }
  const originalDate = creationRecord?.fechaHoraPublicacion ||
    (creationRecord?.fechaPublicacion ? creationRecord.fechaPublicacion + 'T00:00' : '');
  const originalEnd = creationRecord?.fechaProgramadaDespublicacion || creationRecord?.fechaDespublicacion;
  const end = at === originalDate && originalEnd ? originalEnd : at && edict ? tenthBusinessDay(at.slice(0, 10)) : '';
  return { at, edict, link, error, end };
}

function creationChecks() {
  const kind = creationFields.kind.value;
  const ids = registeredRecipients;
  return [
    Boolean(kind && (kind !== 'facturacion' || creationFields.billing.value) && creationFields.title.value.trim() && creationFields.year.value && creationFields.month.value),
    ids.length > 0,
    creationFiles.length > 0,
    !configuration().error
  ];
}

function refreshCreation() {
  const billing = creationFields.kind.value === 'facturacion';
  $('creation-billing').hidden = !billing;
  creationFields.billing.disabled = !billing;
  const checks = creationChecks();
  const ids = registeredRecipients;
  const reviewCount = ids.filter(id => recipientKind(id, creationFields.kind.value) === 'review').length;
  const settings = configuration();
  const date = settings.end;
  const area = creationFields.area.value === 'cobro' ? 'De cobro' : 'Tributaria';
  const typeText = creationFields.kind.selectedOptions[0]?.textContent || 'Selecciona una opción';
  const subtype = billing && creationFields.billing.value ? ' (' + creationFields.billing.selectedOptions[0].textContent + ')' : '';
  $('creation-general-summary').textContent = area + ' · ' + typeText + subtype;
  $('creation-recipient-summary').textContent = ids.length ? ids.length + (ids.length === 1 ? ' agregado' : ' agregados') : 'Pegue números de documento, CHIP o placas desde Excel.';
  $('creation-pdf-summary').textContent = creationFiles.length ? creationFiles.length + ' PDF' : 'Adjunte uno o varios documentos';
  const settingType = billing ? 'Facturación' : creationFields.kind.value.replace('Notificación Remates Tributarios', 'Remates');
  creationFields.endDate.disabled = !settings.edict && !date;
  creationFields.endDate.value = date ? displayDate(date) + ' (10 días hábiles)' : '';
  $('creation-end-label').textContent = settings.edict ? 'Fecha de despublicación' : 'Fecha de despublicación (No aplica)';
  $('creation-settings-summary').textContent = (settingType ? settingType + ' · ' : '') +
    (date ? 'Despublicación automática: ' + displayDate(date) + ' (10 días hábiles)' : settings.edict ? 'Seleccione la fecha de publicación' : 'Despublicación: No aplica');
  const settingsError = $('creation-settings-error');
  settingsError.textContent = settings.error;
  settingsError.hidden = !settings.error || !settings.at && !settings.link;

  const messages = [
    checks[0] ? 'Completo' : 'Faltan datos obligatorios',
    checks[1] ? ids.length + (ids.length === 1 ? ' identificación registrada' : ' identificaciones registradas') + (reviewCount ? ' · ' + reviewCount + ' por revisar' : '') : 'Faltan notificados',
    checks[2] ? creationFiles.length + ' PDF' : 'Faltan documentos PDF',
    settings.error || (isFuturePublication({ fechaHoraPublicacion: settings.at }) ? 'Publicación programada' : 'Publicación al confirmar')
  ];
  document.querySelectorAll('.creation-status li').forEach((item, index) => {
    const complete = checks[index] && (index !== 3 || checks.slice(0, 3).every(Boolean));
    item.classList.toggle('complete', complete);
    let icon = item.querySelector('.material-symbols-rounded');
    if (!icon) {
      icon = symbol('check_circle');
      item.prepend(icon);
    }
    icon.textContent = complete ? 'check_circle' : '';
    item.querySelector('small').textContent = messages[index];
  });
  $('creation-progress').value = document.querySelectorAll('.creation-status li.complete').length;
  $('creation-publish').disabled = creationBusy || Boolean(recipientBatch().count) || !checks.every(Boolean);
  renderRecipients();
  $('creation-draft').disabled = creationBusy;

  const list = $('creation-file-list');
  list.hidden = !creationFiles.length;
  list.replaceChildren(...creationFiles.map((file, index) => {
    const item = document.createElement('li');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.append(symbol('delete'));
    remove.setAttribute('aria-label', 'Quitar ' + file.name);
    remove.addEventListener('click', () => {
      creationFiles.splice(index, 1);
      refreshCreation();
      creationFields.documents.focus();
    });
    const icon = document.createElement('span');
    icon.className = 'file-icon';
    icon.append(symbol('description'));
    const meta = document.createElement('span');
    meta.className = 'file-meta';
    const name = document.createElement('strong');
    name.textContent = file.name;
    const size = document.createElement('small');
    size.textContent = formattedFileSize(file);
    meta.append(name, size);
    item.append(icon, meta, remove);
    return item;
  }));
}

function openCreation(record = null) {
  creationSession++;
  creationBusy = false;
  creationRecord = record;
  creationFiles = [...filesFor(record)];
  creationForm.reset();
  const year = Number(localDay().slice(0, 4));
  const years = [...new Set([...(record?.vigencia ? [record.vigencia] : []), ...Array.from({ length: 41 }, (_, index) => String(year + 1 - index))])].sort().reverse();
  creationFields.year.replaceChildren(new Option('Selecciona una opción', ''), ...years.map(value => new Option(value)));
  const months = new Intl.DateTimeFormat('es-CO', { month: 'long' });
  creationFields.month.replaceChildren(new Option('Selecciona una opción', ''), ...Array.from({ length: 12 }, (_, index) => {
    const label = months.format(new Date(2026, index, 1));
    return new Option(label[0].toUpperCase() + label.slice(1), String(index + 1));
  }));
  $('creation-title').textContent = $('creation-current').textContent = record ? 'Editar notificación' : 'Nueva notificación';
  $('creation-draft').textContent = record ? 'Guardar cambios' : 'Guardar como borrador';
  $('creation-publish').hidden = Boolean(record);
  $('creation-status').hidden = Boolean(record);
  $('creation-error').hidden = $('creation-file-error').hidden = $('creation-file-status').hidden = true;
  for (const details of creationForm.querySelectorAll('details')) details.open = details.id === 'creation-general';
  creationFields.area.value = record?.categoria || 'tributarias';
  creationTypeOptions();
  const billing = record?.tipoFormulario === 'facturacion' || record?.tipo?.startsWith('Facturación - ');
  creationFields.kind.value = billing ? 'facturacion' : record?.tipo || '';
  creationFields.billing.value = billing ? record.tipo || '' : '';
  creationFields.title.value = record?.acto || '';
  creationFields.year.value = record?.vigencia || '';
  creationFields.month.value = record?.mes || (record?.fechaPublicacion ? String(Number(record.fechaPublicacion.slice(5, 7))) : '');
  creationFields.description.value = record?.descripcion || '';
  registeredRecipients = [...new Set((record?.documento || '').split(',').map(value => value.trim().toUpperCase()).filter(Boolean))];
  recipientNotice = '';
  creationFields.publicationAt.min = record ? '' : localDay() + 'T00:00';
  creationFields.publicationAt.value = record?.fechaHoraPublicacion || (record?.fechaPublicacion ? record.fechaPublicacion + 'T00:00' : bogotaDateTime.format(new Date()).replace(' ', 'T'));
  creationFields.regulation.value = record?.normatividad || '';
  creationFields.referenceUrl.value = record?.enlaceAdicional || '';
  refreshCreation();
}

creationForm.addEventListener('input', event => {
  if (event.target.id === 'recipient-search' || event.target.id === 'recipient-type') {
    renderRecipients();
    return;
  }
  if (event.target.name === 'area') creationTypeOptions();
  if (event.target.name === 'recipients') recipientNotice = '';
  $('creation-error').hidden = true;
  refreshCreation();
});

const creationDrop = $('creation-drop');
const maxPdfSize = 20 * 1024 * 1024;

async function addCreationDocuments(files) {
  if (!files.length || creationBusy) return;
  const session = creationSession;
  const error = $('creation-file-error');
  const status = $('creation-file-status');
  error.hidden = true;
  status.textContent = 'Cargando documentos…';
  status.hidden = false;
  creationBusy = true;
  refreshCreation();
  const problems = [];
  let added = 0;
  let duplicates = 0;
  try {
    for (const file of files) {
      if (session !== creationSession) return;
      if (!/\.pdf$/i.test(file.name)) {
        problems.push(file.name + ': selecciona un archivo PDF.');
        continue;
      }
      if (file.size > maxPdfSize) {
        problems.push(file.name + ': supera el límite de 20 MB.');
        continue;
      }
      try {
        const header = await file.slice(0, 5).text();
        if (header !== '%PDF-') throw new Error('El contenido del archivo no corresponde a un PDF.');
        if (session !== creationSession) return;
        const loaded = await readPDF(file);
        if (session !== creationSession) return;
        if (creationFiles.some(existing => existing.name === loaded.name && existing.url === loaded.url)) duplicates++;
        else { creationFiles.push(loaded); added++; }
      } catch (problem) {
        problems.push(file.name + ': ' + problem.message);
      }
    }
  } finally {
    if (session === creationSession) {
      error.textContent = problems.join(' ');
      error.hidden = !problems.length;
      status.textContent = added + (added === 1 ? ' PDF adjunto' : ' PDF adjuntos') +
        (duplicates ? ' · ' + duplicates + (duplicates === 1 ? ' duplicado omitido' : ' duplicados omitidos') : '');
      status.hidden = !added && !duplicates;
      creationFields.documents.value = '';
      creationBusy = false;
      refreshCreation();
    }
  }
}

creationFields.documents.addEventListener('change', () => addCreationDocuments([...creationFields.documents.files]));
creationDrop.addEventListener('dragover', event => {
  event.preventDefault();
  creationDrop.classList.add('drag-active');
});
creationDrop.addEventListener('dragleave', event => {
  if (!creationDrop.contains(event.relatedTarget)) creationDrop.classList.remove('drag-active');
});
creationDrop.addEventListener('drop', event => {
  event.preventDefault();
  creationDrop.classList.remove('drag-active');
  addCreationDocuments([...event.dataTransfer.files]);
});

function creationError(message) {
  const error = $('creation-error');
  error.textContent = message;
  error.hidden = false;
}

creationForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (creationBusy) return;
  const publish = !creationRecord && event.submitter?.value === 'publish';
  const title = creationFields.title.value.trim();
  if (!title) {
    $('creation-general').open = true;
    creationFields.title.focus();
    creationError('Ingresa el título de la notificación.');
    return;
  }
  if (recipientBatch().count) {
    $('creation-recipients').open = true;
    $('recipient-add').focus();
    creationError('Agrega los registros pegados o limpia el texto antes de continuar.');
    return;
  }
  if (publish && !creationChecks().every(Boolean)) return;
  const settings = configuration();
  if (creationRecord && ['Publicada', 'Programada'].includes(creationRecord.estado) &&
      !creationChecks().every(Boolean)) {
    creationError('Completa los datos, los destinatarios, los documentos y las fechas antes de guardar.');
    return;
  }
  if (creationRecord && settings.error) {
    $('creation-settings').open = true;
    creationError(settings.error);
    return;
  }
  const record = { ...creationRecord, id: creationRecord?.id || crypto.randomUUID(),
    formularioCompleto: true, estado: creationRecord?.estado || 'Borrador', acto: title, categoria: creationFields.area.value,
    tipo: creationFields.kind.value === 'facturacion' ? creationFields.billing.value : creationFields.kind.value,
    tipoFormulario: creationFields.kind.value,
    documento: registeredRecipients.join(','), vigencia: creationFields.year.value, mes: creationFields.month.value,
    descripcion: creationFields.description.value.trim(), files: [...creationFiles],
    normatividad: creationFields.regulation.value, enlaceAdicional: settings.link,
    fechaHoraPublicacion: settings.at || null, fechaProgramadaDespublicacion: settings.end || null
  };
  if (['Publicada', 'Programada'].includes(record.estado)) {
    record.fechaPublicacion = settings.at.slice(0, 10);
    record.estado = isFuturePublication(record) ? 'Programada' :
      settings.end && settings.end <= localDay() ? 'Despublicada' : 'Publicada';
    record.fechaDespublicacion = record.estado === 'Despublicada' ? settings.end : null;
  }
  const action = creationRecord ? 'Modificación' : 'Creación';
  if (publish) {
    confirmPublication(record, action);
    return;
  }
  creationBusy = true;
  refreshCreation();
  const saved = await saveAdmin(record, action, creationError);
  creationBusy = false;
  refreshCreation();
  if (!saved) return;
  location.hash = 'admin';
  notifyAdmin(action === 'Modificación' ? 'Los cambios se guardaron correctamente.' : 'La notificación se guardó como borrador.');
});

const views = [...document.querySelectorAll('[data-view]')];
const routes = ['impuestos','notificaciones','tributarias','cobro','consulta-tributarias','consulta-cobro','admin','auditoria','nueva-notificacion'];
async function navigate() {
  await adminReady;
  await applyScheduledWithdrawals();
  const route = location.hash.slice(1);
  if (route === 'contenido') return;
  const edit = route.startsWith('editar-notificacion/') ? records.find(record =>
    'editar-notificacion/' + encodeURIComponent(record.id) === route) : null;
  const active = edit ? 'nueva-notificacion' : routes.includes(route) ? route : 'impuestos';
  const isCreation = active === 'nueva-notificacion';
  const isQuery = active.startsWith('consulta-');
  for (const view of views) view.hidden = view.dataset.view !== (isQuery ? 'consulta' : active);
  const isAdmin = active === 'admin' || active === 'auditoria' || isCreation;
  document.body.classList.toggle('portal', !isQuery && !isAdmin);
  document.body.classList.toggle('admin-mode', isAdmin);
  document.body.classList.toggle('creation-mode', isCreation);
  $('public-header').hidden = $('public-footer').hidden = isAdmin;
  $('admin-header').hidden = !isAdmin;
  for (const [nav, route] of [['admin-nav','admin'], ['audit-nav','auditoria']]) {
    if (active === route || (isCreation && route === 'admin')) $(nav).setAttribute('aria-current', 'page');
    else $(nav).removeAttribute('aria-current');
  }
  if (active === 'admin') renderAdmin();
  if (active === 'auditoria') renderAudit();
  if (isCreation) openCreation(edit);
  else creationSession++;
  $('back-site').href = isQuery ? '#' + active.split('-')[1] : '#impuestos';
  if (isQuery) {
    $('results').hidden = true;
    selectCategory(active.split('-')[1]);
    updateTypes();
    clearSearchError();
  }
  if (routes.includes(route) || edit) window.scrollTo(0, 0);
}
const adminReady = loadAdminStorage();
window.addEventListener('hashchange', navigate);
navigate();
setInterval(async () => {
  if (document.hidden) return;
  await adminReady;
  await applyScheduledWithdrawals();
}, 60000);
for (const button of document.querySelectorAll('[data-panel]')) {
  button.addEventListener('click', () => {
    for (const option of button.parentElement.querySelectorAll('[data-panel]')) {
      const selected = button === option;
      option.setAttribute('aria-pressed', String(selected));
      $(option.dataset.panel).hidden = !selected;
    }
  });
}
const calendar = $('date-fields');
const dateToggle = $('date-toggle');
const monthSelect = $('calendar-month');
const yearSelect = $('calendar-year');
const today = new Date();
const monthNames = new Intl.DateTimeFormat('es-CO', { month: 'long' });
const fullDate = new Intl.DateTimeFormat('es-CO', { dateStyle: 'full' });
const firstYear = Math.min(today.getFullYear() - 20, ...records.filter(row => row.fechaPublicacion).map(row => Number(row.fechaPublicacion.slice(0, 4))));
const lastYear = today.getFullYear() + 10;
let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let pendingStart = '';
monthSelect.replaceChildren(...Array.from({ length: 12 }, (_, index) =>
  new Option(monthNames.format(new Date(2026, index, 1)), String(index))));
yearSelect.replaceChildren(...Array.from({ length: lastYear - firstYear + 1 }, (_, index) =>
  new Option(String(firstYear + index))));

function closeCalendar(restoreFocus = false) {
  calendar.hidden = true;
  dateToggle.setAttribute('aria-expanded', 'false');
  pendingStart = '';
  if (restoreFocus) dateToggle.focus();
}

function resetRange() {
  rangeStart = rangeEnd = pendingStart = '';
  $('date-caption').textContent = 'Rango de fechas';
}

function renderCalendar(focusDay = false) {
  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();
  monthSelect.value = String(month);
  yearSelect.value = String(year);
  $('month-prev').disabled = year === firstYear && month === 0;
  $('month-next').disabled = year === lastYear && month === 11;
  $('calendar-hint').textContent = pendingStart ? 'Selecciona la fecha final' : 'Selecciona la fecha inicial';
  const days = $('calendar-days');
  const offset = (displayedMonth.getDay() + 6) % 7;
  const cells = Array.from({ length: offset }, () => document.createElement('span'));
  const pad = number => String(number).padStart(2, '0');
  for (let day = 1; day <= new Date(year, month + 1, 0).getDate(); day++) {
    const date = [year, pad(month + 1), pad(day)].join('-');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = day;
    button.setAttribute('aria-label', fullDate.format(new Date(year, month, day)));
    const endpoint = pendingStart ? date === pendingStart : date === rangeStart || date === rangeEnd;
    button.setAttribute('aria-pressed', String(endpoint));
    if (!pendingStart && date > rangeStart && date < rangeEnd) button.className = 'in-range';
    button.addEventListener('click', () => {
      if (!pendingStart) {
        pendingStart = date;
        renderCalendar(true);
        return;
      }
      [rangeStart, rangeEnd] = [pendingStart, date].sort();
      $('date-caption').textContent = displayDate(rangeStart) + ' – ' + displayDate(rangeEnd);
      closeCalendar(true);
      clearSearchError();
    });
    cells.push(button);
  }
  days.replaceChildren(...cells);
  if (focusDay) days.querySelector('[aria-pressed="true"]')?.focus();
}

function changeMonth(month, year = displayedMonth.getFullYear()) {
  displayedMonth = new Date(year, month, 1);
  renderCalendar();
}

dateToggle.addEventListener('click', () => {
  if (!calendar.hidden) {
    closeCalendar();
    return;
  }
  if (rangeStart) {
    const [year, month] = rangeStart.split('-').map(Number);
    displayedMonth = new Date(year, month - 1, 1);
  }
  calendar.hidden = false;
  dateToggle.setAttribute('aria-expanded', 'true');
  renderCalendar();
  monthSelect.focus();
});
$('month-prev').addEventListener('click', () => changeMonth(displayedMonth.getMonth() - 1));
$('month-next').addEventListener('click', () => changeMonth(displayedMonth.getMonth() + 1));
monthSelect.addEventListener('change', () => changeMonth(Number(monthSelect.value)));
yearSelect.addEventListener('change', () => changeMonth(displayedMonth.getMonth(), Number(yearSelect.value)));
$('calendar-clear').addEventListener('click', () => {
  resetRange();
  closeCalendar(true);
  clearSearchError();
});
document.addEventListener('click', event => {
  if (!calendar.hidden && !event.composedPath().includes(calendar.parentElement)) closeCalendar();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !calendar.hidden) closeCalendar(true);
});
$('previous-page').addEventListener('click', () => { currentPage--; showResults(lastMatches); });
$('next-page').addEventListener('click', () => { currentPage++; showResults(lastMatches); });
