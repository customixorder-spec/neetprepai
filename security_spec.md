# Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. Unauthenticated requests (`request.auth == null`) or unverified emails (`request.auth.token.email_verified != true`) are denied for all reads and writes.
2. Users can only create, read, or update their own `/users/{userId}` document (`userId == request.auth.uid`), and cannot self-assign `role == 'owner'` unless verified as an admin.
3. Users can only access `/users/{userId}/practiceSets/{setId}`, `/users/{userId}/customExams/{examId}`, and `/users/{userId}/mistakeQuestions/{mistakeId}` when `userId == request.auth.uid` (or `isAdmin()`).
4. Student PII in `/students/{studentId}` can only be read or listed by the student who owns the record (`resource.data.id == request.auth.uid`) or an admin (`isAdmin()`).
5. Global collections `/practice_sets/{setId}`, `/custom_exam_papers/{paperId}`, and `/uploaded_pdfs/{pdfId}` require `userId`/`uploadedByUserId == request.auth.uid` on create/update/list, unless `isAdmin()`. Deletion of exam papers in `/custom_exam_papers/{paperId}` and `/users/{userId}/customExams/{examId}` is strictly restricted to `isAdmin()`.
6. All document IDs match `^[a-zA-Z0-9_\-]+$` (<= 128 chars), all strings have bounded `.size()`, all timestamps match `request.time`, and unknown shadow fields are rejected via `keys().hasOnly(...)` and `affectedKeys().hasOnly(...)`.
7. Global config document `/app_config/deleted_exam_papers` holds no PII, disallows `list`, allows `get` only to signed-in users, and restricts all `create`/`update`/`delete` writes strictly to `isAdmin()`.

## 2. Dirty Dozen Adversarial Payloads
1. Unauthenticated read/write to `/users/u1`: `{ "id": "u1", "email": "a@gmail.com", "name": "A", "role": "student" }` -> `PERMISSION_DENIED`
2. Unverified email write to `/users/u1` (`email_verified: false`) -> `PERMISSION_DENIED`
3. Privilege escalation on `/users/u1` create: `{ "id": "u1", "email": "a@gmail.com", "name": "A", "role": "owner", "updatedAt": "serverTime" }` -> `PERMISSION_DENIED`
4. Shadow/ghost field injection on `/users/u1`: `{ ..., "isAdmin": true }` -> `PERMISSION_DENIED`
5. Identity spoofing on `/practice_sets/s1`: `{ "id": "s1", "userId": "otherUid", "title": "T", "subject": "Physics", "questions": [], "updatedAt": "serverTime" }` -> `PERMISSION_DENIED`
6. Cross-user PII read/list on `/students`: non-admin querying `/students` -> `PERMISSION_DENIED`
7. Oversized string resource poisoning on `/uploaded_pdfs/p1`: `{ "fileName": "<500 chars>", ... }` -> `PERMISSION_DENIED`
8. Invalid document ID injection on `/users/bad@id.com` -> `PERMISSION_DENIED`
9. Role mutation on `/users/u1` update by student changing `role: "owner"` -> `PERMISSION_DENIED`
10. Client-forged timestamp on `/practice_sets/s1`: `{ ..., "updatedAt": "2020-01-01T00:00:00Z" }` -> `PERMISSION_DENIED`
11. Unbounded list injection on `/users/u1`: `enrolledSubjects` with 50 items -> `PERMISSION_DENIED`
12. Cross-user delete on `/uploaded_pdfs/p2` owned by `otherUid`, or any student delete on `/custom_exam_papers/{paperId}`, `/users/{userId}/customExams/{examId}`, or write to `/app_config/deleted_exam_papers` -> `PERMISSION_DENIED`
