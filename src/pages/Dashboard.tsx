import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { fetchDiplomas } from '../store/slices/diplomaSlice';
import { fetchDecisions } from '../store/slices/decisionSlice';
import { fetchCertificates } from '../store/slices/certificateSlice';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: diplomas } = useAppSelector((state) => state.diploma);
  const { items: decisions } = useAppSelector((state) => state.decision);
  const { items: certificates, total: totalCerts } = useAppSelector(
    (state) => state.certificate
  );

  useEffect(() => {
    dispatch(fetchDiplomas({ page: 1, limit: 100 }));
    dispatch(fetchDecisions({ page: 1, limit: 100 }));
    dispatch(fetchCertificates({ page: 1, limit: 100 }));
  }, [dispatch]);

  const activeDiploma = diplomas.find((d) => d.status === 'active');

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <h3>Sổ Văn bằng</h3>
            <p className="stat-value">{diplomas.length}</p>
            {activeDiploma && (
              <p className="stat-subtitle">Sổ hiện tại: {activeDiploma.year}</p>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Quyết định</h3>
            <p className="stat-value">{decisions.length}</p>
            <p className="stat-subtitle">Đợt tốt nghiệp</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎓</div>
          <div className="stat-content">
            <h3>Văn bằng</h3>
            <p className="stat-value">{totalCerts}</p>
            <p className="stat-subtitle">Đã cấp phát</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Sinh viên</h3>
            <p className="stat-value">{certificates.length}</p>
            <p className="stat-subtitle">Trong hệ thống</p>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="recent-section">
          <h2>Sổ Văn bằng Gần đây</h2>
          {diplomas.length > 0 ? (
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Năm</th>
                  <th>Trạng thái</th>
                  <th>Số hiện tại</th>
                </tr>
              </thead>
              <tbody>
                {diplomas.slice(0, 5).map((d) => (
                  <tr key={d.id}>
                    <td>{d.year}</td>
                    <td>
                      <span className={`badge badge-${d.status}`}>
                        {d.status === 'active' ? 'Đang sử dụng' : 'Đã đóng'}
                      </span>
                    </td>
                    <td>{d.currentNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty">Chưa có sổ văn bằng nào</p>
          )}
        </div>

        <div className="recent-section">
          <h2>Quyết định Gần đây</h2>
          {decisions.length > 0 ? (
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Số QĐ</th>
                  <th>Ngày ban hành</th>
                  <th>Trích yếu</th>
                </tr>
              </thead>
              <tbody>
                {decisions.slice(0, 5).map((d) => (
                  <tr key={d.id}>
                    <td>{d.decisionNumber}</td>
                    <td>{new Date(d.issuedDate).toLocaleDateString('vi-VN')}</td>
                    <td className="truncate">{d.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty">Chưa có quyết định nào</p>
          )}
        </div>
      </div>
    </div>
  );
};