/**
 * 과목명: 고급웹프로그래밍
 * 과제번호: 2
 * 이름: 우엔꽁빈
 * 학번: 60244072
 */

// 항공출발 정보 관리 프론트엔드 스크립트
document.addEventListener('click', async (e) => {
  const editBtn = e.target.closest('.btn-edit');
  const delBtn = e.target.closest('.btn-del');
  if (!editBtn && !delBtn) return;// 클릭한 게 수정 또는 삭제 버튼이 아니면 무시
  const tr = e.target.closest('tr[data-id]');
  const id = tr?.getAttribute('data-id');
  if (!id) return;

  if (editBtn) { // 수정 버튼 클릭 시
    const airline = prompt('airline?', tr.querySelector('.c-airline').textContent.trim());
    if (airline === null) return;
    const to = prompt('to?', tr.querySelector('.c-to').textContent.trim());
    if (to === null) return;
    const gate = prompt('gate?', tr.querySelector('.c-gate').textContent.trim());
    if (gate === null) return;

    const res = await fetch(`/flights/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ airline, to, gate })
    });
    if (res.ok) location.reload();
    else alert('수정 실패');
  }

  if (delBtn) { // 삭제 버튼 클릭 시
    if (!confirm('삭제하시겠습니까?')) return;
    const res = await fetch(`/flights/${id}`, { method: 'DELETE' });
    if (res.ok) location.reload();
    else alert('삭제 실패');
  }
});
