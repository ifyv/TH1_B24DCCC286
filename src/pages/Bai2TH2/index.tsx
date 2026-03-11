import { Tabs } from 'antd';
import KhoiKienThuc from './KhoiKienThuc';
import MonHoc from './MonHoc';
import CauHoi from './CauHoi';
import DeThi from './DeThi';

const { TabPane } = Tabs;

export default () => {
  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Khối kiến thức" key="1">
        <KhoiKienThuc />
      </TabPane>

      <TabPane tab="Môn học" key="2">
        <MonHoc />
      </TabPane>

      <TabPane tab="Câu hỏi" key="3">
        <CauHoi />
      </TabPane>

      <TabPane tab="Tạo đề thi" key="4">
        <DeThi />
      </TabPane>
    </Tabs>
  );
};